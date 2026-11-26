import type { Dict } from './tr';

export const en: Dict = {
  meta: {
    title: 'DocAI | AI that reads documents and updates your CRM',
    description:
      'DocAI reads quotes, contracts, invoices and forms, pulls out what matters and turns it into CRM records. A product by AppSheet Solutions.',
  },
  nav: {
    process: 'How it works',
    capabilities: 'Capabilities',
    demo: 'Example',
    agency: 'Agency',
    contact: 'Contact',
    cta: 'Message on WhatsApp',
    by: 'by AppSheet Solutions',
    skip: 'Skip to content',
    switchTo: "Türkçe'ye geç",
    home: 'DocAI home',
  },
  hero: {
    kicker: 'AI document automation',
    title: ['Documents come in.', 'Your CRM updates itself.'],
    sub: 'DocAI reads quotes, contracts, invoices and forms, pulls out what matters and turns it into CRM records. No manual data entry.',
    primary: 'Message on WhatsApp',
    secondary: 'How it works',
    scroll: 'Scroll',
  },
  problem: {
    kicker: 'Today',
    items: [
      {
        title: 'Documents arrive from everywhere.',
        note: 'Email attachments, phone photos, scanned forms, PDFs.',
      },
      { title: 'Someone types them all in.', note: 'Open, read, copy, paste. Again for every document.' },
      {
        title: 'The CRM is always a step behind.',
        note: 'When records are incomplete, follow-ups, quotes and collections slip too.',
      },
    ],
  },
  process: {
    kicker: 'How it works',
    heading: 'Four steps.',
    step: 'Step',
    steps: [
      {
        title: 'Collect',
        text: 'Email, a shared folder, a form or a photo from a phone. Every document lands in one queue.',
      },
      {
        title: 'Read',
        text: 'DocAI recognises the document type and reads its content: scanned, photographed or digital.',
      },
      {
        title: 'Extract and check',
        text: 'It picks out fields such as customer, amount, date and due date. Where it is unsure, it stops and asks you.',
      },
      {
        title: 'Write to the CRM',
        text: 'A record is created or updated, the document is linked to the customer and the next task is assigned.',
      },
    ],
  },
  caps: {
    kicker: 'Capabilities',
    heading: 'What DocAI does',
    items: [
      {
        title: 'Classifies',
        text: 'Quote, contract or invoice? Each document is sorted by type the moment it arrives.',
      },
      {
        title: 'Extracts fields',
        text: 'What is in the document becomes structured data: who, what, how much, when.',
      },
      {
        title: 'Cross-checks',
        text: 'It compares what it extracted with your existing records and flags what does not match.',
      },
      {
        title: 'Answers questions',
        text: 'Ask your documents: “When does this customer’s contract end?”',
      },
    ],
  },
  demo: {
    kicker: 'Example',
    title: 'Try it with a document.',
    sub: 'Pick a sample document and watch DocAI turn it into a CRM record.',
    sample: 'This is an animation. It uses sample data that does not belong to a real customer.',
    tabsLabel: 'Choose a sample document',
    docLabel: 'Incoming document',
    run: 'Process with DocAI',
    again: 'Play again',
    recordTitle: 'CRM record',
    recordEmpty: 'The record appears here once the document is processed.',
    status: { idle: 'Waiting', running: 'Reading…', done: 'Record created' },
    docs: [
      {
        tab: 'Quote request',
        kind: 'Email',
        lines: [
          'From: [[1|Deniz Arslan]] <deniz@samplemachinery.example>',
          'Subject: Request for quote',
          '',
          'Hello,',
          'At [[0|Sample Machinery Inc.]] we would like a quote for [[2|40 DN20 hydraulic hoses]].',
          'Delivery is needed at our [[4|Bursa]] warehouse by [[3|15 December 2026]].',
          'Kind regards.',
        ],
        fields: [
          { label: 'Customer', value: 'Sample Machinery Inc.' },
          { label: 'Contact', value: 'Deniz Arslan' },
          { label: 'Request', value: '40 × DN20 hydraulic hose' },
          { label: 'Needed by', value: '15 December 2026' },
          { label: 'Delivery', value: 'Bursa' },
          { label: 'Next step', value: 'Prepare quote · assigned to sales' },
        ],
      },
      {
        tab: 'Contract',
        kind: 'PDF',
        lines: [
          'SERVICE AGREEMENT',
          '',
          'Parties: the Provider and [[0|Sample Logistics Ltd.]]',
          'Subject: [[1|Monthly maintenance and support]]',
          'Start: [[2|1 January 2027]] · Term: [[3|12 months]]',
          'Monthly fee: [[4|TRY 18,500 + VAT]]',
          'Termination requires 30 days written notice.',
        ],
        fields: [
          { label: 'Customer', value: 'Sample Logistics Ltd.' },
          { label: 'Contract', value: 'Monthly maintenance and support' },
          { label: 'Start', value: '1 January 2027' },
          { label: 'End', value: '31 December 2027' },
          { label: 'Monthly fee', value: 'TRY 18,500 + VAT' },
          { label: 'Next step', value: 'Renewal reminder · 1 November 2027' },
        ],
      },
      {
        tab: 'Invoice',
        kind: 'Scanned image',
        lines: [
          'INVOICE   No: [[1|SMP-2026-0412]]',
          '',
          'To: [[0|Sample Construction Inc.]]',
          'Issue date: [[2|20 November 2026]]',
          'Due: [[3|20 December 2026]]',
          'Consulting services   TRY 36,000.00',
          'VAT 20%   TRY 7,200.00',
          'Total: [[4|TRY 43,200.00]]',
        ],
        fields: [
          { label: 'Customer', value: 'Sample Construction Inc.' },
          { label: 'Invoice no', value: 'SMP-2026-0412' },
          { label: 'Date', value: '20 November 2026' },
          { label: 'Due', value: '20 December 2026' },
          { label: 'Amount', value: 'TRY 43,200.00' },
          { label: 'Next step', value: 'Collection follow-up · 17 December 2026' },
        ],
      },
    ],
  },
  agency: {
    kicker: 'AppSheet Solutions',
    title: ['The agency builds the system.', 'DocAI connects the documents.'],
    text: 'DocAI is a product of AppSheet Solutions, a software team based in Istanbul. The team builds the ERP that runs your operations; DocAI reads the documents that enter it and writes them to the CRM.',
    servicesLabel: 'What the agency does',
    services: [
      'ERP with AppSheet and Apps Script',
      'ERP on Google Cloud',
      'Migration from AppSheet to Google Cloud',
    ],
    site: 'appsheet.com.tr',
    upwork: 'Upwork agency profile',
    newTab: '(opens in a new tab)',
  },
  contact: {
    kicker: 'Contact',
    title: ['Have a process', 'in mind?'],
    sub: 'Send us a sample of your documents. We will work out together what the first version automates.',
    whatsapp: { label: 'WhatsApp', action: 'Open chat' },
    email: { label: 'Email', action: 'Write an email', copy: 'Copy address', copied: 'Copied' },
    upwork: { label: 'Upwork', value: 'AppSheet Solutions agency', action: 'View profile' },
  },
  faq: {
    title: 'Common questions',
    items: [
      {
        q: 'Which documents does DocAI work with?',
        a: 'Business documents such as quotes, contracts, invoices, order forms and application forms. It is set up around your own document types and fields.',
      },
      {
        q: 'Does it connect to the CRM we use?',
        a: 'DocAI is designed to work with systems built on AppSheet and Google Cloud. If you use another CRM, we go through the connection options in the first call.',
      },
      {
        q: 'What happens when the AI is not sure?',
        a: 'It does not finish the record on its own. It flags the field and asks for your approval; the final decision stays with your team.',
      },
      {
        q: 'How do we start?',
        a: 'Message us on WhatsApp or by email. We scope the work on a few sample documents and plan the first version together.',
      },
    ],
  },
  footer: {
    tagline: 'Documents come in. Your CRM updates itself.',
    product: 'A product by AppSheet Solutions',
    rights: '© 2026 DocAI',
    city: 'Istanbul',
    top: 'Back to top',
  },
};
