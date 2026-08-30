import { PolicyItem } from '@/types';

/**
 * All full-text descriptions are drawn from the authoritative DISCLAIMER
 * paragraph in "Red Website Content.docx". Short summaries are the same
 * text pared down for the card view.
 */
export const policies: PolicyItem[] = [
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    description: 'The professional rules governing advocates in India do not permit advertising or solicitation of legal work.',
    fullText: 'The professional rules governing advocates in India do not permit advertising or solicitation of legal work. By accessing this website, you acknowledge and confirm that you are seeking information regarding The Red Associates, Chennai, entirely of your own accord and that no solicitation, advertisement, invitation, or inducement has been made by The Red Associates or any of its members.',
    icon: 'AlertTriangle',
  },
  {
    id: 'no-solicitation',
    title: 'No Solicitation',
    description: 'The information on this website is provided solely for general informational purposes.',
    fullText: 'The information and content available on this website are provided solely for general informational purposes and should not be construed as advertising, solicitation, or an invitation to engage the services of the firm.',
    icon: 'ShieldCheck',
  },
  {
    id: 'no-legal-advice',
    title: 'No Legal Advice',
    description: 'No content on this website should be understood or relied upon as legal advice.',
    fullText: 'No information or material contained herein shall be understood or relied upon as legal advice or as creating an advocate-client relationship. Professional legal counsel should be sought for specific legal matters, and any reliance placed on the information provided here is done at your own discretion.',
    icon: 'FileText',
  },
  {
    id: 'no-liability',
    title: 'Limitation of Liability',
    description: 'The Red Associates is not liable for any loss arising from reliance on this website.',
    fullText: 'The Red Associates shall not be responsible or liable for any loss, consequence, or action arising from reliance upon the information or material provided on this website. Users are advised to consult qualified legal counsel before acting on any information contained herein.',
    icon: 'Shield',
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    description: 'All contents of this website are the intellectual property of The Red Associates.',
    fullText: 'All contents of this website are the intellectual property of The Red Associates and are protected accordingly. Unauthorised reproduction, distribution, transmission, adaptation or use of the content, in whole or in part, is not permitted without prior written consent from the firm.',
    icon: 'Lock',
  },
  {
    id: 'privacy-policy',
    title: 'Privacy & Confidentiality',
    description: 'We respect the confidential nature of professional legal engagements.',
    fullText: 'We respect the confidential nature of professional legal engagements. Any information shared through our consultation system, contact form or other website channels is treated with strict confidentiality and is used solely for the purpose of communicating with you regarding your enquiry. We do not sell, share or disclose personal information to third parties except as required by applicable law.',
    icon: 'Eye',
  },
  {
    id: 'consultation-policy',
    title: 'Consultation Policy',
    description: 'Scheduling a consultation does not establish an advocate-client relationship.',
    fullText: 'Scheduling a consultation through our website does not by itself establish an advocate-client relationship. Such a relationship is formed only upon mutual agreement, completion of applicable formalities and formal engagement of the firm for a specific matter. The information exchanged during a consultation is treated confidentially in accordance with professional legal ethics.',
    icon: 'Calendar',
  },
];
