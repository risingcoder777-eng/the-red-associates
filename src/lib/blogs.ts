/**
 * Shared blog fetching logic — used by both the /api/blogs route
 * and the blogs page (server component).
 *
 * Strategy:
 * 1. Read the blog list from Google Sheets via Apps Script
 * 2. Extract the Medium username from each URL
 * 3. Fetch each unique Medium user's public RSS feed (once, cached)
 *    - Medium blocks scraping individual article HTML (403)
 *    - The RSS feed is public and includes title, image, description, date
 * 4. Match sheet rows to feed entries by post ID
 * 5. Apply user overrides (custom title/image/etc.) from the sheet
 */

const SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL
  || process.env.NEXT_PUBLIC_CONSULTATION_SCRIPT_URL
  || '';

const API_KEY = process.env.APPS_SCRIPT_API_KEY || '';

export interface RawBlogEntry {
  id: string;
  url: string;
  category: string;
  featured: boolean;
  customTitle: string | null;
  customImage: string | null;
  customExcerpt: string | null;
  publishedDate: string | null;
}

export interface EnrichedBlog {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishedDate: string;
  readingTime: string;
  url: string;
  featured: boolean;
}

// ─── URL parsing helpers ────────────────────────────────────────────

/**
 * Extract the Medium username from a URL like:
 *   https://medium.com/@Gowtham_CP/some-title-abc123
 *   https://medium.com/@Gowtham_CP
 *   https://Gowtham.medium.com/some-title-abc123
 * Returns null if not a recognizable Medium URL.
 */
function extractMediumUsername(url: string): string | null {
  try {
    const u = new URL(url);
    // Format: medium.com/@username/...
    if (u.hostname === 'medium.com' || u.hostname === 'www.medium.com') {
      const match = u.pathname.match(/^\/@([^/]+)/);
      if (match) return match[1];
    }
    // Format: username.medium.com/...
    if (u.hostname.endsWith('.medium.com')) {
      return u.hostname.replace('.medium.com', '');
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Extract the Medium post ID from a URL.
 * Medium article URLs end with a hex hash like ...abc123def or /p/abc123def
 */
function extractMediumPostId(url: string): string | null {
  try {
    const u = new URL(url);
    // /p/hash format
    const pathMatch = u.pathname.match(/\/p\/([a-f0-9]+)/i);
    if (pathMatch) return pathMatch[1];
    // /some-title-hash format
    const trailingMatch = u.pathname.match(/-([a-f0-9]+)\/?$/i);
    if (trailingMatch) return trailingMatch[1];
    return null;
  } catch {
    return null;
  }
}

// ─── Medium RSS parsing ─────────────────────────────────────────────

interface MediumFeedItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  contentEncoded: string;
  postId: string | null;
}

function parseCDATA(str: string): string {
  return str.replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
}

function parseRssFeed(xml: string): MediumFeedItem[] {
  const items: MediumFeedItem[] = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g);
  if (!itemMatches) return items;

  for (const itemXml of itemMatches) {
    const titleMatch = itemXml.match(/<title>([\s\S]*?)<\/title>/);
    const linkMatch = itemXml.match(/<link>([\s\S]*?)<\/link>/);
    const dateMatch = itemXml.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
    const descMatch = itemXml.match(/<description>([\s\S]*?)<\/description>/);
    const contentMatch = itemXml.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/);

    const rawLink = linkMatch ? parseCDATA(linkMatch[1].trim()) : '';
    // Strip Medium's RSS tracking params
    const cleanLink = rawLink.split('?')[0];

    items.push({
      title: titleMatch ? parseCDATA(titleMatch[1].trim()) : '',
      link: cleanLink,
      pubDate: dateMatch ? dateMatch[1].trim() : '',
      description: descMatch ? parseCDATA(descMatch[1].trim()) : '',
      contentEncoded: contentMatch ? parseCDATA(contentMatch[1].trim()) : '',
      postId: extractMediumPostId(cleanLink),
    });
  }
  return items;
}

function extractFirstImageFromContent(html: string): string {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : '';
}

function stripHtmlToText(html: string, maxLength: number = 200): string {
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= maxLength) return text;
  const truncated = text.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  return (lastSpace > maxLength - 30 ? truncated.slice(0, lastSpace) : truncated) + '…';
}

function formatPubDate(rssDate: string): string {
  try {
    const d = new Date(rssDate);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

// ─── Feed fetcher (with in-memory cache) ────────────────────────────

async function fetchMediumFeed(username: string): Promise<MediumFeedItem[]> {
  try {
    const feedUrl = `https://medium.com/feed/@${encodeURIComponent(username)}`;
    const res = await fetch(feedUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Accept: 'application/rss+xml, application/xml, text/xml, */*',
      },
      next: { revalidate: 3600 }, // cache the feed for 1 hour
    });
    if (!res.ok) {
      console.error(`[fetchMediumFeed] ${username} returned ${res.status}`);
      return [];
    }
    const xml = await res.text();
    return parseRssFeed(xml);
  } catch (err) {
    console.error('[fetchMediumFeed] failed for', username, err);
    return [];
  }
}

function estimateReadingTime(text: string): string {
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(3, Math.round(words / 200));
  return `${minutes} min`;
}

// ─── Main fetcher ───────────────────────────────────────────────────

export async function fetchBlogs(): Promise<EnrichedBlog[]> {
  if (!SCRIPT_URL) return [];

  try {
    // 1. Fetch blog list from Google Sheet
    const sheetUrl = `${SCRIPT_URL}?action=getBlogs${API_KEY ? '&apiKey=' + encodeURIComponent(API_KEY) : ''}`;
    const sheetRes = await fetch(sheetUrl, {
      redirect: 'follow',
      next: { revalidate: 600 },
    });

    if (!sheetRes.ok) return [];

    const sheetData = await sheetRes.json();
    const rawBlogs: RawBlogEntry[] = sheetData.blogs || [];

    if (rawBlogs.length === 0) return [];

    // 2. Group blogs by Medium username and fetch each feed once
    const usernames = new Set<string>();
    for (const b of rawBlogs) {
      const u = extractMediumUsername(b.url);
      if (u) usernames.add(u);
    }

    const feedByUsername = new Map<string, MediumFeedItem[]>();
    await Promise.all(
      Array.from(usernames).map(async (u) => {
        const items = await fetchMediumFeed(u);
        feedByUsername.set(u, items);
      })
    );

    // 3. Enrich each blog by matching against its author's feed
    const enrichedBlogs: EnrichedBlog[] = rawBlogs.map((raw): EnrichedBlog & { _sortDate: number } => {
      const username = extractMediumUsername(raw.url);
      const postId = extractMediumPostId(raw.url);
      const feed = username ? feedByUsername.get(username) : undefined;

      // Match by postId, or fall back to matching by link prefix
      let feedItem: MediumFeedItem | undefined;
      if (feed) {
        feedItem = feed.find((it) => it.postId && it.postId === postId);
        if (!feedItem) {
          // Fallback: try matching by URL similarity (in case postId regex fails)
          feedItem = feed.find((it) => raw.url.startsWith(it.link) || it.link.startsWith(raw.url));
        }
      }

      const title = raw.customTitle
        || feedItem?.title
        || 'Untitled Article';

      const feedImage = feedItem ? extractFirstImageFromContent(feedItem.contentEncoded) : '';
      const coverImage = raw.customImage
        || feedImage
        || '/images/blog-1.jpg';

      const feedExcerpt = feedItem
        ? stripHtmlToText(feedItem.description || feedItem.contentEncoded, 200)
        : '';
      const excerpt = raw.customExcerpt
        || feedExcerpt
        || 'Read the full article on Medium.';

      const publishedDate = raw.publishedDate
        || (feedItem ? formatPubDate(feedItem.pubDate) : '')
        || '';

      // Timestamp used only for sorting; RSS pubDate is the most reliable source
      let sortDate = 0;
      if (feedItem?.pubDate) {
        const t = Date.parse(feedItem.pubDate);
        if (!isNaN(t)) sortDate = t;
      }
      if (!sortDate && raw.publishedDate) {
        const t = Date.parse(raw.publishedDate);
        if (!isNaN(t)) sortDate = t;
      }

      return {
        id: raw.id,
        title,
        excerpt,
        category: raw.category,
        coverImage,
        publishedDate,
        readingTime: estimateReadingTime(feedItem?.contentEncoded || excerpt),
        url: raw.url,
        featured: raw.featured,
        _sortDate: sortDate,
      };
    });

    // Sort newest first — home page and blogs page both benefit from this
    enrichedBlogs.sort((a, b) => (b as any)._sortDate - (a as any)._sortDate);

    // Strip the internal _sortDate before returning
    return enrichedBlogs.map(({ _sortDate, ...b }: any) => b);
  } catch (err) {
    console.error('[fetchBlogs] Error:', err);
    return [];
  }
}
