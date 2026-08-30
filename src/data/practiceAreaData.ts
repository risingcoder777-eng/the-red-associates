import { PracticeAreaData } from '@/types';

/**
 * All service descriptions and overview paragraphs match the "Red Website Content.docx"
 * exactly, word-for-word. Do not paraphrase — edit the DOCX instead.
 */
export const practiceAreaData: PracticeAreaData[] = [
  /* ─── 1. CIVIL LAW ─────────────────────────────────────────────── */
  {
    id: 'civil-property',
    title: 'Civil & Property Litigation',
    pageSlug: 'civil-property-litigation',
    icon: 'Scale',
    heroTagline: 'Resolving Civil Disputes',
    heroSubTagline: 'Through the Law.',
    description: 'Civil litigation involves legal proceedings concerning the rights, responsibilities and interests of individuals, businesses, organisations and other parties. Disputes may arise from property, contracts, financial transactions, possession, agreements, damages and other civil relationships.',
    overviewText: 'A civil proceeding may be initiated when a party seeks a legal remedy before the appropriate court. Depending on the circumstances, the court may be asked to protect a legal right, recover money, determine ownership or status, enforce a contractual obligation, prevent a particular act, award compensation or grant any other remedy recognised by law.',
    services: [
      { icon: 'Home', title: 'Property & Title Disputes', description: 'Disputes concerning ownership, title, possession, boundaries, partition and other rights relating to property.' },
      { icon: 'Banknote', title: 'Money Recovery', description: 'Proceedings for recovery of amounts arising from loans, transactions, contracts, business dealings or other legally enforceable obligations.' },
      { icon: 'FileText', title: 'Contract & Agreement Disputes', description: 'Disputes concerning the interpretation, performance, breach or enforcement of contracts and agreements.' },
      { icon: 'ShieldAlert', title: 'Injunction Proceedings', description: 'Proceedings seeking court orders to prevent an act, protect an existing right or maintain a particular legal position.' },
      { icon: 'Award', title: 'Declaration of Rights', description: 'Proceedings seeking a formal determination by the court concerning a person\'s legal right, title, status or entitlement.' },
      { icon: 'Target', title: 'Specific Performance', description: 'Proceedings seeking enforcement of contractual obligations where performance of the agreement itself is sought as a legal remedy.' },
      { icon: 'Coins', title: 'Damages & Compensation', description: 'Claims arising from loss, breach of contract, injury or other circumstances where compensation may be available under law.' },
      { icon: 'LayoutGrid', title: 'Partition Proceedings', description: 'Proceedings concerning the division of jointly held or inherited property among persons having a legal share or interest.' },
      { icon: 'DoorOpen', title: 'Possession & Eviction Matters', description: 'Legal proceedings concerning possession, occupation, recovery of possession and related rights in immovable property.' },
      { icon: 'Scale', title: 'Civil Appeals & Revisions', description: 'Proceedings challenging judgments, decrees or orders before the appropriate appellate or revisional forums.' },
      { icon: 'Gavel', title: 'Execution Proceedings', description: 'Proceedings undertaken to enforce and give effect to a judgment, decree or order passed by a competent court.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We carefully analyse the facts, documents and legal issues involved in your civil matter to develop a clear understanding of the case.' },
      { step: '02', title: 'Strategize', description: 'Through focused research and careful analysis, we develop a precise legal strategy aligned with applicable law and procedural requirements.' },
      { step: '03', title: 'Represent', description: 'We execute with diligence, providing professional representation before courts, tribunals and statutory authorities at every stage.' },
    ],
  },

  /* ─── 2. CRIMINAL LAW ──────────────────────────────────────────── */
  {
    id: 'criminal',
    title: 'Criminal Litigation',
    pageSlug: 'criminal-litigation',
    icon: 'Shield',
    heroTagline: 'Legal Representation in',
    heroSubTagline: 'Criminal Proceedings.',
    description: 'Criminal litigation involves legal proceedings arising from allegations that a person has committed an offence under applicable criminal law. Such proceedings may involve individuals, businesses, organisations or other parties and can arise at different stages, from the initial complaint or investigation through trial, appeal and other proceedings.',
    overviewText: 'Criminal proceedings may be initiated through a complaint, information provided to the police, registration of an FIR or other procedures recognised by law. Depending on the nature of the matter, the proceedings may involve investigation, arrest, bail, filing of a charge sheet or complaint, trial, judgment, appeal or revision.',
    services: [
      { icon: 'FileWarning', title: 'Criminal Complaints & FIR Matters', description: 'Legal proceedings relating to complaints, registration of FIRs, investigation and other matters arising at the initial stage of a criminal case.' },
      { icon: 'KeyRound', title: 'Bail & Anticipatory Bail', description: 'Proceedings seeking regular bail or anticipatory bail in accordance with the applicable criminal procedure.' },
      { icon: 'Scale', title: 'Criminal Trials', description: 'Representation in criminal trials involving examination of evidence, witnesses, documents and legal submissions before the appropriate court.' },
      { icon: 'XCircle', title: 'Quashing Proceedings', description: 'Proceedings seeking appropriate relief against criminal proceedings where such relief is available under law.' },
      { icon: 'ArrowUpCircle', title: 'Criminal Appeals', description: 'Proceedings challenging a judgment, conviction, acquittal, sentence or other order before the appropriate appellate court.' },
      { icon: 'RefreshCw', title: 'Criminal Revisions', description: 'Proceedings seeking examination or revision of an order or proceeding before the appropriate revisional forum.' },
      { icon: 'CreditCard', title: 'Cheque Dishonour Proceedings', description: 'Legal proceedings arising from dishonour of cheques and related statutory and criminal proceedings.' },
      { icon: 'Banknote', title: 'Economic & Financial Offences', description: 'Proceedings involving allegations concerning financial transactions, cheating, breach of trust, fraud and other economic offences.' },
      { icon: 'Monitor', title: 'Cyber Crime Matters', description: 'Criminal proceedings relating to offences involving computers, electronic records, online transactions, digital communications and other technology-related activities.' },
      { icon: 'Home', title: 'Property-Related Offences', description: 'Proceedings involving allegations relating to theft, criminal trespass, misappropriation, damage to property and other property-related offences.' },
      { icon: 'Building2', title: 'Criminal Proceedings Before Magistrate & Sessions Courts', description: 'Representation and legal assistance in proceedings before appropriate Magistrate Courts, Sessions Courts and other competent judicial forums.' },
      { icon: 'Gavel', title: 'Execution & Sentence-Related Proceedings', description: 'Legal proceedings concerning implementation, suspension, modification or other matters relating to a sentence or criminal court order, where permitted by law.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We review the charges, evidence, FIR and all circumstances to build a complete picture of your criminal matter.' },
      { step: '02', title: 'Strategize', description: 'We develop a robust defence strategy grounded in legal precedent, procedural requirements and thorough preparation.' },
      { step: '03', title: 'Represent', description: 'We provide diligent courtroom advocacy to protect your rights and freedom at every stage of the proceedings.' },
    ],
  },

  /* ─── 3. CORPORATE & COMMERCIAL LAW ────────────────────────────── */
  {
    id: 'commercial',
    title: 'Corporate & Commercial Litigation',
    pageSlug: 'commercial-corporate-litigation',
    icon: 'Building2',
    heroTagline: 'Resolving Business &',
    heroSubTagline: 'Commercial Disputes.',
    description: 'Corporate and commercial litigation involves legal disputes arising from business activities, commercial transactions, contracts, corporate relationships and financial obligations. Such disputes may involve companies, partnerships, business owners, shareholders, directors, investors, employees, vendors, customers or other parties.',
    overviewText: 'Commercial disputes can affect business operations, financial interests and contractual relationships. Depending on the nature of the dispute, legal proceedings may involve negotiation, mediation, arbitration, commercial courts, tribunals or other appropriate judicial and statutory forums.',
    services: [
      { icon: 'FileText', title: 'Commercial Contract Disputes', description: 'Disputes relating to the interpretation, performance, breach or enforcement of commercial contracts and business agreements.' },
      { icon: 'Users', title: 'Corporate & Shareholder Disputes', description: 'Disputes involving shareholders, directors, management, ownership interests, corporate decisions and other issues arising within companies.' },
      { icon: 'Banknote', title: 'Money Recovery & Commercial Claims', description: 'Proceedings for recovery of amounts arising from business transactions, unpaid invoices, loans, contracts and other commercial obligations.' },
      { icon: 'Handshake', title: 'Partnership & Business Disputes', description: 'Disputes concerning partnership rights, business interests, accounts, management, dissolution and obligations between business partners.' },
      { icon: 'GitBranch', title: 'Joint Venture Disputes', description: 'Disputes arising from joint venture arrangements, business collaborations, investment obligations, management rights or contractual responsibilities.' },
      { icon: 'PieChart', title: 'Share & Ownership Disputes', description: 'Disputes concerning shares, ownership interests, transfer of shares and related rights and obligations.' },
      { icon: 'AlertTriangle', title: 'Insolvency & Recovery Matters', description: 'Legal proceedings and disputes concerning financial obligations, recovery claims and matters arising under applicable insolvency laws.' },
      { icon: 'Building', title: 'Commercial Property Disputes', description: 'Disputes concerning commercial properties, leases, licences, possession, development agreements and related contractual rights.' },
      { icon: 'Briefcase', title: 'Business & Transactional Disputes', description: 'Disputes arising from commercial transactions, supply arrangements, service agreements, investments and other business relationships.' },
      { icon: 'ArrowUpCircle', title: 'Commercial Appeals & Related Proceedings', description: 'Proceedings challenging judgments, orders or decisions before the appropriate appellate, revisional or statutory forums.' },
      { icon: 'ShieldAlert', title: 'Injunction & Interim Relief', description: 'Proceedings seeking urgent or interim protection of contractual, commercial, corporate or other legal rights during the pendency of a dispute.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We assess the commercial landscape, contractual obligations, corporate relationships and business implications of your dispute.' },
      { step: '02', title: 'Strategize', description: 'We design a strategy that balances legal outcomes with business objectives, considering negotiation, mediation and litigation options.' },
      { step: '03', title: 'Represent', description: 'We deliver results through skilled representation before commercial courts, tribunals and other appropriate forums.' },
    ],
  },

  /* ─── 4. FAMILY & MATRIMONIAL LAW ─────────────────────────────── */
  {
    id: 'family',
    title: 'Family & Matrimonial Litigation',
    pageSlug: 'family-matrimonial-litigation',
    icon: 'Heart',
    heroTagline: 'Legal Proceedings Concerning',
    heroSubTagline: 'Family & Matrimonial Relationships.',
    description: 'Family and matrimonial litigation involves legal proceedings arising from marriage, family relationships, separation, financial responsibilities, child-related matters and other disputes between family members.',
    overviewText: 'These matters can involve both personal and legal issues and may require proceedings before Family Courts, District Courts, Magistrate Courts or other appropriate judicial forums. Depending on the circumstances, a matter may involve negotiation, mediation, counselling, litigation, appeals or other legal proceedings.',
    services: [
      { icon: 'FileX', title: 'Divorce Proceedings', description: 'Legal proceedings seeking dissolution of marriage under the applicable personal law, including proceedings based on grounds recognised by law.' },
      { icon: 'Handshake', title: 'Mutual Consent Divorce', description: 'Proceedings where both spouses mutually agree to dissolve their marriage in accordance with the applicable legal procedure.' },
      { icon: 'Heart', title: 'Matrimonial Disputes', description: 'Legal proceedings arising from disputes between spouses concerning marriage, separation, marital rights and related issues.' },
      { icon: 'Banknote', title: 'Maintenance Proceedings', description: 'Proceedings concerning financial support or maintenance claimed by a spouse, child or other person entitled to seek maintenance under applicable law.' },
      { icon: 'Baby', title: 'Child Custody & Visitation', description: 'Proceedings concerning the care, custody, residence and visitation rights of children, with the welfare of the child being a central consideration.' },
      { icon: 'HeartHandshake', title: 'Restitution of Conjugal Rights', description: 'Proceedings concerning the restoration of marital cohabitation where recognised under the applicable personal law.' },
      { icon: 'Split', title: 'Judicial Separation', description: 'Proceedings seeking judicial separation without dissolution of the marriage, where such remedy is available under the applicable law.' },
      { icon: 'ShieldAlert', title: 'Domestic Violence Proceedings', description: 'Legal proceedings arising from allegations of domestic violence and claims for remedies available under applicable law.' },
      { icon: 'Home', title: 'Matrimonial Property & Financial Matters', description: 'Disputes concerning property, financial obligations, assets and other monetary issues arising in connection with matrimonial relationships.' },
      { icon: 'Users', title: 'Guardianship Proceedings', description: 'Legal proceedings concerning the appointment or declaration of guardianship and other matters relating to the care and welfare of a child.' },
      { icon: 'ArrowUpCircle', title: 'Matrimonial Appeals & Revisions', description: 'Proceedings challenging judgments, orders or decisions passed in matrimonial and family-related matters before the appropriate appellate or revisional forums.' },
      { icon: 'Building2', title: 'Family Court Proceedings', description: 'Representation and legal assistance in proceedings before Family Courts and other competent judicial forums in matters arising from matrimonial and family relationships.' },
      { icon: 'MessageSquare', title: 'Mediation & Family Dispute Resolution', description: 'Assistance in resolving family and matrimonial disputes through mediation, negotiation and other appropriate dispute-resolution mechanisms.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We listen with care and assess the personal and legal dimensions of your family situation with sensitivity.' },
      { step: '02', title: 'Strategize', description: 'We create a plan that considers the well-being of all parties involved alongside legal objectives and procedural requirements.' },
      { step: '03', title: 'Represent', description: 'We advocate with sensitivity and professional diligence, seeking the best resolution through appropriate legal channels.' },
    ],
  },

  /* ─── 5. LABOUR & EMPLOYMENT LAW ──────────────────────────────── */
  {
    id: 'labour',
    title: 'Labour & Employment Litigation',
    pageSlug: 'labour-employment-litigation',
    icon: 'Briefcase',
    heroTagline: 'Addressing Workplace &',
    heroSubTagline: 'Employment-Related Legal Disputes.',
    description: 'Labour and employment disputes arise from disagreements between employers and employees concerning employment relationships, workplace conditions, contractual obligations, wages, termination, service conditions and other employment-related rights.',
    overviewText: 'These matters may involve employees, employers, companies, establishments, workmen, management or other parties. Depending on the nature of the dispute, proceedings may be initiated before labour authorities, conciliation officers, Labour Courts, Industrial Tribunals, civil courts, High Courts or other appropriate forums.',
    services: [
      { icon: 'FileText', title: 'Employment Contract Disputes', description: 'Disputes concerning employment agreements, terms and conditions of service, contractual obligations and other employment-related arrangements.' },
      { icon: 'XCircle', title: 'Wrongful Termination & Dismissal', description: 'Proceedings concerning termination, dismissal, discharge or removal from employment and the legal rights arising from such actions.' },
      { icon: 'Banknote', title: 'Wages & Salary Disputes', description: 'Disputes relating to unpaid wages, salary, statutory payments, deductions, overtime and other employment-related monetary claims.' },
      { icon: 'Briefcase', title: 'Service & Employment Conditions', description: 'Matters concerning employment conditions, duties, benefits, leave, working conditions and other terms governing an employment relationship.' },
      { icon: 'Users', title: 'Industrial Disputes', description: 'Legal proceedings arising from disputes between employers and employees or workmen concerning employment, non-employment, terms of employment or conditions of labour.' },
      { icon: 'AlertTriangle', title: 'Disciplinary Proceedings', description: 'Legal assistance concerning disciplinary action, charge sheets, domestic enquiries and related employment proceedings.' },
      { icon: 'AlertOctagon', title: 'Workplace Misconduct Matters', description: 'Matters involving allegations of misconduct and disputes arising from internal or disciplinary proceedings.' },
      { icon: 'ShieldAlert', title: 'Workplace Harassment Matters', description: 'Legal assistance concerning workplace harassment and proceedings under applicable employment and workplace protection laws.' },
      { icon: 'Award', title: 'Employee Benefits & Statutory Claims', description: 'Disputes relating to statutory employment benefits and other rights available under applicable labour legislation.' },
      { icon: 'UserMinus', title: 'Retrenchment & Lay-Off Matters', description: 'Legal proceedings and disputes concerning retrenchment, lay-off, closure and other employment-related actions governed by applicable law.' },
      { icon: 'Landmark', title: 'Labour Authority Proceedings', description: 'Representation and legal assistance in proceedings before labour authorities, conciliation officers and other statutory authorities.' },
      { icon: 'Building2', title: 'Labour Court & Industrial Tribunal Proceedings', description: 'Representation in disputes and proceedings before Labour Courts, Industrial Tribunals and other competent forums.' },
      { icon: 'Scale', title: 'Employment-Related Litigation', description: 'Proceedings before appropriate courts and forums concerning employment rights, contractual obligations and workplace disputes.' },
      { icon: 'ArrowUpCircle', title: 'Labour Appeals & Related Proceedings', description: 'Proceedings challenging judgments, awards, orders or decisions before appropriate appellate, revisional or constitutional forums.' },
      { icon: 'Handshake', title: 'Settlement & Dispute Resolution', description: 'Assistance in negotiation, conciliation, mediation and other appropriate mechanisms for resolving employment-related disputes.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We review employment terms, workplace circumstances, applicable labour laws and the procedural framework governing your matter.' },
      { step: '02', title: 'Strategize', description: 'We build a case strategy that leverages statutory protections, legal precedent and the appropriate dispute-resolution mechanism.' },
      { step: '03', title: 'Represent', description: 'We advocate before labour authorities, tribunals, courts and in negotiations for the best possible outcome.' },
    ],
  },

  /* ─── 6. TAX LAW ──────────────────────────────────────────────── */
  {
    id: 'tax',
    title: 'Tax Litigation',
    pageSlug: 'tax-litigation',
    icon: 'FileText',
    heroTagline: 'Navigating Tax Disputes,',
    heroSubTagline: 'Compliance & Proceedings.',
    description: 'Tax law involves the legal framework governing the assessment, collection and administration of taxes, duties and other statutory levies. Tax-related matters may involve individuals, businesses, companies and other entities and can arise from assessments, transactions, returns, classifications, exemptions, credits, demands and other tax-related obligations.',
    overviewText: 'Tax disputes may involve proceedings before tax authorities, appellate authorities, tribunals, courts and other appropriate forums. Depending on the nature of the matter, proceedings may include assessment, adjudication, appeal, revision, rectification, recovery, writ proceedings or other remedies available under applicable law.',
    services: [
      { icon: 'FileText', title: 'Income Tax Matters', description: 'Legal proceedings and disputes concerning income tax assessments, demands, exemptions, deductions, additions and other matters arising under applicable income tax laws.' },
      { icon: 'Receipt', title: 'GST Matters', description: 'Legal assistance concerning Goods and Services Tax, including assessments, demands, input tax credit, classification, registration and other GST-related disputes.' },
      { icon: 'FileSpreadsheet', title: 'GST Litigation', description: 'Representation in proceedings arising from GST assessments, notices, adjudication orders, demands, penalties, input tax credit disputes and related appeals.' },
      { icon: 'Coins', title: 'Input Tax Credit Disputes', description: 'Matters concerning eligibility, utilisation, reversal, denial and other disputes relating to input tax credit under applicable tax laws.' },
      { icon: 'Search', title: 'Tax Assessments & Adjudication', description: 'Legal assistance in responding to assessment proceedings, show-cause notices, adjudication proceedings and tax demands.' },
      { icon: 'ArrowUpCircle', title: 'Tax Appeals & Revisions', description: 'Proceedings challenging assessment orders, adjudication orders and other tax decisions before the appropriate appellate and revisional authorities.' },
      { icon: 'Building2', title: 'Tax Tribunal Proceedings', description: 'Representation in tax-related proceedings before appropriate tribunals and appellate forums.' },
      { icon: 'Ship', title: 'Customs Matters', description: 'Legal proceedings concerning customs assessments, classification, valuation, exemptions, duties, imports, exports and related disputes.' },
      { icon: 'Anchor', title: 'Customs Litigation', description: 'Representation in disputes arising from customs notices, adjudication orders, demands, penalties and other customs-related proceedings.' },
      { icon: 'Tag', title: 'Tax Classification Disputes', description: 'Disputes concerning classification of goods or services and the corresponding tax treatment under applicable law.' },
      { icon: 'Award', title: 'Tax Exemption & Concession Matters', description: 'Legal matters concerning eligibility, interpretation and disputes relating to tax exemptions, concessions, notifications and statutory benefits.' },
      { icon: 'AlertTriangle', title: 'Tax Penalties & Recovery Proceedings', description: 'Proceedings concerning tax penalties, interest, recovery measures and related statutory actions.' },
      { icon: 'Mail', title: 'Tax Notices & Departmental Proceedings', description: 'Legal assistance in examining and responding to notices, communications, summons and proceedings initiated by tax authorities.' },
      { icon: 'Scale', title: 'Writ Proceedings in Tax Matters', description: 'Proceedings before constitutional courts concerning tax-related orders, jurisdictional issues, procedural irregularities and other matters where appropriate.' },
      { icon: 'ClipboardCheck', title: 'Tax Compliance & Advisory', description: 'Legal guidance concerning the interpretation and application of tax provisions, notifications, circulars and other applicable requirements.' },
      { icon: 'Handshake', title: 'Tax Dispute Resolution', description: 'Assistance in resolving tax disputes through appropriate statutory remedies, representations, negotiations and other legally recognised mechanisms.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We analyse assessments, notices, the applicable tax provisions and the full legal landscape of your tax matter.' },
      { step: '02', title: 'Strategize', description: 'We identify the strongest grounds for relief and construct a compelling case with precise documentation and legal research.' },
      { step: '03', title: 'Represent', description: 'We represent you before tax authorities, appellate authorities, tribunals and constitutional courts with focused advocacy.' },
    ],
  },

  /* ─── 7. INTELLECTUAL PROPERTY LAW ────────────────────────────── */
  {
    id: 'ip',
    title: 'Intellectual Property Litigation',
    pageSlug: 'intellectual-property-litigation',
    icon: 'Lightbulb',
    heroTagline: 'Protecting & Enforcing',
    heroSubTagline: 'Intellectual Property Rights.',
    description: 'Intellectual Property (IP) litigation involves legal disputes concerning rights over creations, brands, inventions, artistic works, designs and other forms of intellectual property. These disputes may arise when intellectual property is used, copied, registered, transferred or commercially exploited without proper authorisation or in violation of legal rights.',
    overviewText: 'Intellectual property disputes may involve individuals, businesses, companies, creators, inventors, brand owners and other rights holders. Depending on the nature of the matter, proceedings may be brought before appropriate courts, tribunals, statutory authorities or other forums having jurisdiction.',
    services: [
      { icon: 'Tag', title: 'Trademark Disputes', description: 'Legal proceedings concerning trademarks, brand names, logos, symbols and other marks used to identify goods or services.' },
      { icon: 'AlertTriangle', title: 'Trademark Infringement', description: 'Proceedings arising from unauthorised use of a trademark or a deceptively similar mark in a manner that may violate the rights of the registered proprietor.' },
      { icon: 'Copy', title: 'Passing Off', description: 'Proceedings concerning unauthorised use of a name, mark, get-up or other representation that may cause confusion or lead the public to associate one business or product with another.' },
      { icon: 'FileText', title: 'Copyright Disputes', description: 'Legal proceedings concerning unauthorised use, reproduction, distribution, adaptation or other exploitation of protected creative works.' },
      { icon: 'FileWarning', title: 'Copyright Infringement', description: 'Proceedings relating to the unauthorised use of literary, artistic, musical, cinematographic, software or other protected works.' },
      { icon: 'Lightbulb', title: 'Patent Disputes', description: 'Legal proceedings concerning patent rights, including disputes relating to the use, validity, infringement or enforcement of patented inventions.' },
      { icon: 'Zap', title: 'Patent Infringement', description: 'Proceedings concerning unauthorised making, using, selling, offering for sale or importing of a patented invention, subject to the applicable law.' },
      { icon: 'Palette', title: 'Design Disputes', description: 'Disputes concerning registered designs, unauthorised use of protected designs and enforcement of design rights.' },
      { icon: 'Lock', title: 'Trade Secret & Confidential Information', description: 'Disputes involving unauthorised disclosure, use or misuse of confidential business information, proprietary information or trade secrets.' },
      { icon: 'Globe', title: 'Domain Name Disputes', description: 'Legal disputes concerning domain names that may involve trademark rights, business identity, passing off or other intellectual property issues.' },
      { icon: 'FileSignature', title: 'IP Licensing & Assignment Disputes', description: 'Disputes arising from agreements concerning the licensing, assignment, transfer or commercial use of intellectual property rights.' },
      { icon: 'Briefcase', title: 'IP Commercialisation Disputes', description: 'Disputes relating to the commercial exploitation, ownership, use or contractual arrangements concerning intellectual property assets.' },
      { icon: 'ClipboardCheck', title: 'IP Registration & Opposition Matters', description: 'Proceedings and disputes relating to applications, objections, oppositions and other matters concerning registration of intellectual property rights before appropriate authorities.' },
      { icon: 'ShieldAlert', title: 'Injunction & Interim Relief', description: 'Proceedings seeking interim or permanent court orders to restrain unauthorised use or protect intellectual property rights during the pendency of a dispute.' },
      { icon: 'ArrowUpCircle', title: 'IP Appeals & Related Proceedings', description: 'Proceedings challenging decisions or orders relating to intellectual property rights before appropriate courts and statutory forums.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We evaluate your intellectual property rights, identify potential infringements and assess the legal framework applicable to your matter.' },
      { step: '02', title: 'Strategize', description: 'We develop a protection and enforcement strategy tailored to your specific intellectual property assets and commercial objectives.' },
      { step: '03', title: 'Represent', description: 'We provide focused advocacy before appropriate courts, tribunals and statutory authorities to protect your intellectual property rights.' },
    ],
  },

  /* ─── 8. ALTERNATIVE DISPUTE RESOLUTION ───────────────────────── */
  {
    id: 'adr',
    title: 'Alternative Dispute Resolution',
    pageSlug: 'alternative-dispute-resolution',
    icon: 'Handshake',
    heroTagline: 'Resolving Disputes Beyond',
    heroSubTagline: 'Traditional Court Proceedings.',
    description: 'Alternative Dispute Resolution (ADR) refers to methods of resolving legal and commercial disputes through processes other than a conventional court trial. ADR can provide parties with structured mechanisms to discuss, negotiate and resolve disputes, depending on the nature of the matter and the applicable legal framework.',
    overviewText: 'ADR may be used in commercial, contractual, family, employment, property and other disputes where the parties are legally permitted to resolve their differences through an alternative process.',
    services: [
      { icon: 'Scale', title: 'Arbitration', description: 'A dispute resolution process in which parties submit their dispute to an arbitrator or arbitral tribunal for determination in accordance with the applicable arbitration agreement and law.' },
      { icon: 'MessageSquare', title: 'Mediation', description: 'A structured process in which an independent mediator assists the parties in communicating, identifying issues and exploring a mutually acceptable settlement.' },
      { icon: 'Users', title: 'Conciliation', description: 'A process in which a neutral third party assists disputing parties in reaching an agreed resolution and may facilitate discussions and settlement proposals.' },
      { icon: 'Handshake', title: 'Negotiation', description: 'Direct discussions between parties, often with legal representatives, to identify issues and explore possible terms for resolving a dispute without formal adjudication.' },
      { icon: 'Building2', title: 'Commercial Dispute Resolution', description: 'ADR mechanisms for resolving disputes arising from commercial transactions, contracts, business relationships, partnerships and other commercial arrangements.' },
      { icon: 'FileSignature', title: 'Contractual Dispute Resolution', description: 'Assistance in resolving disputes in accordance with dispute-resolution clauses contained in contracts and commercial agreements.' },
      { icon: 'Timer', title: 'Pre-Litigation Dispute Resolution', description: 'Exploring appropriate settlement mechanisms before commencing formal court proceedings, where such resolution is suitable and legally permissible.' },
      { icon: 'FileText', title: 'Arbitration Agreement & Clause Review', description: 'Legal examination of arbitration clauses and agreements to understand the rights, obligations and procedural framework applicable to a dispute.' },
      { icon: 'Briefcase', title: 'Arbitration Proceedings', description: 'Legal assistance and representation during arbitral proceedings, including preparation of claims, responses, evidence and legal submissions.' },
      { icon: 'ShieldAlert', title: 'Interim Relief in Arbitration', description: 'Proceedings seeking appropriate interim protection in connection with arbitration, where permitted under applicable law.' },
      { icon: 'Gavel', title: 'Arbitration-Related Court Proceedings', description: 'Court proceedings connected with arbitration, including matters concerning appointment of arbitrators, interim measures, challenges and enforcement, as applicable.' },
      { icon: 'Award', title: 'Arbitral Award & Enforcement', description: 'Legal assistance concerning the interpretation, challenge and enforcement of arbitral awards in accordance with applicable law.' },
      { icon: 'ClipboardCheck', title: 'Settlement & Consent Arrangements', description: 'Assistance in documenting negotiated settlements and agreed resolutions in an appropriate legal form.' },
    ],
    approachSteps: [
      { step: '01', title: 'Understand', description: 'We assess the dispute, the relationship between parties and determine the most appropriate resolution mechanism under the circumstances.' },
      { step: '02', title: 'Strategize', description: 'We prepare a tailored strategy for mediation, arbitration or negotiation, focused on achieving an efficient and fair resolution.' },
      { step: '03', title: 'Represent', description: 'We advocate for a resolution that protects your interests while seeking an efficient outcome outside of traditional court proceedings.' },
    ],
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeAreaData | undefined {
  return practiceAreaData.find(area => area.pageSlug === slug);
}

export function getAllPracticeAreaSlugs(): string[] {
  return practiceAreaData.map(area => area.pageSlug);
}
