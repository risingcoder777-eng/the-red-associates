'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, Calendar, Search, Tag } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishedDate: string;
  readingTime: string;
  url: string;
  featured?: boolean;
}

interface BlogsClientProps {
  blogs: Blog[];
}

const categoryColors: Record<string, string> = {
  'Corporate Law':   'bg-blue-50 text-blue-700 border-blue-100',
  'Property Law':    'bg-amber-50 text-amber-700 border-amber-100',
  'Family Law':      'bg-pink-50 text-pink-700 border-pink-100',
  'Criminal Law':    'bg-red-50 text-[#B91C1C] border-red-100',
  'Tax Law':         'bg-green-50 text-green-700 border-green-100',
  'Employment Law':  'bg-purple-50 text-purple-700 border-purple-100',
  'IP Law':          'bg-orange-50 text-orange-700 border-orange-100',
  'Litigation':      'bg-red-50 text-[#B91C1C] border-red-100',
  'Corporate & Commercial': 'bg-blue-50 text-blue-700 border-blue-100',
  'General':         'bg-gray-50 text-gray-600 border-gray-100',
};

export default function BlogsClient({ blogs }: BlogsClientProps) {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  // Featured blog: first with featured:true, or first blog if none flagged
  const featuredBlog = useMemo(
    () => blogs.find(b => b.featured) || blogs[0],
    [blogs]
  );

  // Extract unique categories from the actual blog data
  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    blogs.forEach(b => b.category && set.add(b.category));
    return Array.from(set);
  }, [blogs]);

  // Whether a filter/search is active — controls whether featured hero shows and
  // whether the featured article is included in the grid
  const isFiltering = active !== 'All' || search.trim() !== '';

  const filtered = useMemo(() => {
    // When filtering, show ALL matching blogs (including the featured one)
    // When not filtering, hide the featured from the grid since it's shown above
    const source = isFiltering
      ? blogs
      : blogs.filter(b => b.id !== featuredBlog?.id);

    return source.filter(b => {
      const matchCat = active === 'All' || b.category === active;
      const matchSearch = !search
        || b.title.toLowerCase().includes(search.toLowerCase())
        || b.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [blogs, featuredBlog, active, search, isFiltering]);

  if (!blogs || blogs.length === 0) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-[24px] font-bold font-serif text-[#1F2937] mb-3">No articles yet</h2>
          <p className="text-[14px] text-gray-500">Check back soon for legal insights and analysis.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* ── Featured Article — only shown when no filter is active ── */}
      {featuredBlog && !isFiltering && (
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="w-6 h-px bg-[#B91C1C]" />
              <span className="text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase">Featured Article</span>
            </div>

            <ScrollReveal>
              <a
                href={featuredBlog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 rounded-[20px] md:rounded-[24px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-gray-100 bg-white hover:shadow-[0_16px_48px_rgba(185,28,28,0.1)] transition-shadow duration-300">
                  {/* Image */}
                  <div className="relative h-[220px] md:h-[300px] lg:h-[420px] overflow-hidden">
                    <Image
                      src={featuredBlog.coverImage}
                      alt={featuredBlog.title}
                      fill
                      unoptimized={featuredBlog.coverImage.startsWith('http')}
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                    <div className="absolute top-5 left-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B91C1C] text-white text-[11px] font-bold uppercase tracking-wider">
                        <Tag size={10} /> {featuredBlog.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-10 lg:p-14 flex flex-col justify-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-100 text-[11px] font-bold uppercase tracking-wider mb-5 md:mb-6 w-fit">
                      ★ Featured Insight
                    </div>
                    <h2 className="text-[22px] md:text-[26px] lg:text-[30px] font-bold font-serif text-[#1F2937] leading-[1.2] mb-4 group-hover:text-[#B91C1C] transition-colors">
                      {featuredBlog.title}
                    </h2>
                    <p className="text-[13px] md:text-[14px] text-gray-500 leading-[1.75] mb-6 md:mb-8 line-clamp-3">
                      {featuredBlog.excerpt}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-5 md:pt-6 border-t border-gray-100">
                      <div className="flex items-center gap-3 md:gap-4 text-[11px] md:text-[12px] text-gray-400 font-medium">
                        {featuredBlog.publishedDate && (
                          <span className="flex items-center gap-1.5"><Calendar size={12} />{featuredBlog.publishedDate}</span>
                        )}
                        <span className="flex items-center gap-1.5"><Clock size={12} />{featuredBlog.readingTime} read</span>
                      </div>
                      <span className="inline-flex items-center gap-2 text-[#B91C1C] font-bold text-[12px] md:text-[13px] group-hover:gap-3 transition-all">
                        Read on Medium <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ── All Articles ─────────────────────────────────────────── */}
      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Filter + Search bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-5 mb-8 md:mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-3 md:px-4 py-1.5 rounded-full text-[11px] md:text-[12px] font-bold border transition-all ${
                    active === cat
                      ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-[#B91C1C] hover:text-[#B91C1C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-[260px] flex-shrink-0">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-[10px] border border-gray-200 bg-white text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#B91C1C] transition-colors"
                suppressHydrationWarning
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400 text-[14px]">No articles match your search.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {filtered.map((blog, i) => (
                <ScrollReveal key={blog.id} delay={Math.min(i * 0.05, 0.3)}>
                  <a
                    href={blog.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    <div className="bg-white rounded-[16px] md:rounded-[20px] overflow-hidden border border-gray-100 hover:border-[#B91C1C]/20 hover:shadow-[0_12px_32px_rgba(185,28,28,0.08)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                      <div className="relative h-[180px] md:h-[210px] overflow-hidden">
                        <Image
                          src={blog.coverImage}
                          alt={blog.title}
                          fill
                          unoptimized={blog.coverImage.startsWith('http')}
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-bold ${categoryColors[blog.category] || 'bg-gray-50 text-gray-600 border-gray-100'}`}>
                            {blog.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 md:p-6 flex flex-col flex-grow">
                        <div className="flex items-center gap-3 md:gap-4 text-[11px] text-gray-400 mb-3">
                          {blog.publishedDate && (
                            <span className="flex items-center gap-1"><Calendar size={11} />{blog.publishedDate}</span>
                          )}
                          <span className="flex items-center gap-1"><Clock size={11} />{blog.readingTime} read</span>
                        </div>
                        <h3 className="text-[15px] md:text-[16px] font-bold font-serif text-[#1F2937] leading-snug mb-3 line-clamp-2 group-hover:text-[#B91C1C] transition-colors">
                          {blog.title}
                        </h3>
                        <p className="text-[12px] md:text-[13px] text-gray-500 leading-[1.7] line-clamp-3 flex-grow mb-4 md:mb-5">
                          {blog.excerpt}
                        </p>
                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[#B91C1C] text-[12px] font-bold group-hover:gap-2.5 transition-all">
                            Read on Medium <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
