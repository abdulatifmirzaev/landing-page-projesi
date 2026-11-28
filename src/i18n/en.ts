import type { Dict } from './tr';

export const en: Dict = {
  meta: {
    title: 'DocAI | AI that does the factory paperwork',
    description:
      'DocAI reads delivery notes, invoices, orders and stock count forms, then updates stock, warehouse and accounting records without manual data entry. A product by AppSheet Solutions.',
  },
  nav: {
    process: 'Flow',
    teams: 'Teams',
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
    kicker: 'Document automation for factories',
    title: ['A delivery note arrives.', 'Stock updates itself.'],
    sub: 'DocAI reads delivery notes, invoices, orders and stock count forms, then updates stock, warehouse and accounting records without manual data entry.',
    primary: 'Message on WhatsApp',
    secondary: 'See the flow',
    scroll: 'Scroll',
    toasts: ['Delivery note read', 'Stock updated', 'Invoice matched to order'],
  },
  problem: {
    kicker: 'On the factory floor today',
    items: [
      {
        title: 'The goods arrived. Stock is still old.',
        note: 'The delivery note is waiting on a desk; the number in the system is not the real one.',
      },
      {
        title: 'The invoice is here, the order is there.',
        note: 'Someone moves between folders, email and Excel to match them.',
      },
      {
        title: 'Month end, and everyone is in Excel.',
        note: 'The same figures are typed in three times, and that is where the errors come from.',
      },
    ],
  },
  process: {
    kicker: 'Flow',
    heading: 'From dock to ledger in four steps.',
    step: 'Step',
    steps: [
      {
        title: 'Goods in',
        text: 'A delivery note, an invoice or an order arrives as paper, a PDF or a photo taken on a phone.',
      },
      {
        title: 'DocAI reads',
        text: 'It recognises the document type and extracts product, quantity, supplier, amount and date.',
      },
      {
        title: 'Stock updates',
        text: 'A receipt is created and the product is written to its place in the warehouse. A quantity that does not match is flagged.',
      },
      {
        title: 'Accounts are posted',
        text: 'The invoice is matched to the order and the delivery note, posted to the supplier account and its due date tracked.',
      },
    ],
  },
  teams: {
    kicker: 'Teams',
    title: 'Every team’s paperwork, in one flow.',
    sub: 'Whichever desk a document lands on, it becomes the same record.',
    items: [
      {
        title: 'Warehouse',
        text: 'Delivery notes and stock count forms become stock movements.',
        chips: ['Delivery note', 'Count form', 'Transfer slip'],
      },
      {
        title: 'Purchasing',
        text: 'Order, delivery note and invoice are matched to each other; any difference is visible.',
        chips: ['Order', 'Delivery note', 'Invoice'],
      },
      {
        title: 'Production',
        text: 'Work orders and quality forms do not stay on paper; they are recorded.',
        chips: ['Work order', 'Quality form', 'Shift report'],
      },
      {
        title: 'Accounting',
        text: 'Invoices are posted to supplier accounts and due dates are tracked.',
        chips: ['Invoice', 'Bank receipt', 'Expense slip'],
      },
    ],
  },
  demo: {
    kicker: 'Example',
    title: 'Try it with a document.',
    sub: 'Pick a sample document and watch DocAI turn it into a record.',
    sample: 'This is an animation. It uses sample data that does not belong to a real company.',
    tabsLabel: 'Choose a sample document',
    docLabel: 'Incoming document',
    run: 'Process with DocAI',
    again: 'Play again',
    recordEmpty: 'The record appears here once the document is processed.',
    status: { idle: 'Waiting', running: 'Reading…', done: 'Record created' },
    docs: [
      {
        tab: 'Delivery note',
        kind: 'Phone photo',
        record: 'Stock receipt',
        lines: [
          'DELIVERY NOTE   No: [[1|SMP-DN-0931]]',
          '',
          'From: [[0|Sample Steel Inc.]]',
          'Dispatch date: [[2|26 November 2026]]',
          'Product: [[3|Steel sheet 3 mm]]',
          'Quantity: [[4|240 pcs]]',
          'Received by: Warehouse 2 goods in',
        ],
        fields: [
          { label: 'Supplier', value: 'Sample Steel Inc.' },
          { label: 'Note no', value: 'SMP-DN-0931' },
          { label: 'Date', value: '26 November 2026' },
          { label: 'Product', value: 'Steel sheet 3 mm' },
          { label: 'Quantity', value: '240 pcs' },
          { label: 'Next step', value: 'Receipt created · Warehouse 2, rack B-14' },
        ],
      },
      {
        tab: 'Supplier invoice',
        kind: 'PDF',
        record: 'Accounting entry',
        lines: [
          'INVOICE   No: [[1|SMP-2026-0412]]',
          '',
          'Seller: [[0|Sample Steel Inc.]]',
          'Order no: [[2|SMP-PO-0207]]',
          'Steel sheet 3 mm   240 pcs',
          'Due: [[3|26 December 2026]]',
          'Total: [[4|TRY 172,800.00]]',
        ],
        fields: [
          { label: 'Supplier', value: 'Sample Steel Inc.' },
          { label: 'Invoice no', value: 'SMP-2026-0412' },
          { label: 'Order', value: 'SMP-PO-0207' },
          { label: 'Due', value: '26 December 2026' },
          { label: 'Amount', value: 'TRY 172,800.00' },
          { label: 'Next step', value: 'Matched to order and delivery note · posted to account' },
        ],
      },
      {
        tab: 'Count form',
        kind: 'Scanned form',
        record: 'Stock adjustment',
        lines: [
          'STOCK COUNT FORM',
          '',
          'Warehouse: [[0|Warehouse 2]]   Rack: [[1|B-14]]',
          'Count date: [[2|30 November 2026]]',
          'Product: [[3|Steel sheet 3 mm]]',
          'In system: 240 pcs',
          'Counted: [[4|236 pcs]]',
        ],
        fields: [
          { label: 'Warehouse', value: 'Warehouse 2' },
          { label: 'Rack', value: 'B-14' },
          { label: 'Date', value: '30 November 2026' },
          { label: 'Product', value: 'Steel sheet 3 mm' },
          { label: 'Counted', value: '236 pcs' },
          { label: 'Next step', value: 'Difference of 4 flagged · awaiting approval' },
        ],
      },
    ],
  },
  agency: {
    kicker: 'AppSheet Solutions',
    title: ['The agency builds the system.', 'DocAI connects the documents.'],
    text: 'DocAI is a product of AppSheet Solutions, a software team based in Istanbul. The team builds the ERP that runs your stock, warehouse and production; DocAI reads the documents that enter it and records them.',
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
    title: ['Which paperwork takes', 'most of your time?'],
    sub: 'Send us a few sample documents. We will work out together what the first version automates.',
    whatsapp: { label: 'WhatsApp', action: 'Open chat' },
    email: { label: 'Email', action: 'Write an email', copy: 'Copy address', copied: 'Copied' },
    upwork: { label: 'Upwork', value: 'AppSheet Solutions agency', action: 'View profile' },
  },
  faq: {
    title: 'Common questions',
    items: [
      {
        q: 'Which documents does DocAI work with?',
        a: 'Factory documents such as delivery notes, invoices, orders, stock count forms, work orders and quality forms. It is set up around your own document types and fields.',
      },
      {
        q: 'Does it connect to the system we use?',
        a: 'DocAI is designed to work with systems built on AppSheet and Google Cloud. If you use another ERP or accounting package, we go through the connection options in the first call.',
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
    tagline: 'A delivery note arrives. Stock updates itself.',
    product: 'A product by AppSheet Solutions',
    rights: '© 2026 DocAI',
    city: 'Istanbul',
    top: 'Back to top',
  },
};
