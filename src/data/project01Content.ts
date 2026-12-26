export interface ExcelSheetSpec {
  order: string;
  name: string;
  purpose: string;
  keyFeatures: string[];
}

export const EXCEL_SHEET_SPECS: ExcelSheetSpec[] = [
  {
    order: '01',
    name: 'README',
    purpose: 'Workbook index, independent practice disclosure, dataset provenance, and navigation guide.',
    keyFeatures: ['Structured Table', 'Color-coded legend', 'Methodology note'],
  },
  {
    order: '02',
    name: 'Guidelines',
    purpose: 'Canonical label lists powering dropdown validation and exact-match audit formulas.',
    keyFeatures: ['Named Taxonomy Columns', 'Inclusion / Exclusion Rules', 'Edge Case Matrix'],
  },
  {
    order: '03',
    name: 'Raw_Data',
    purpose: 'Unmodified synthetic input records separated strictly from annotation outputs.',
    keyFeatures: ['Excel Table (60 rows)', 'Unique ID Primary Keys', 'Channel & Language Metadata'],
  },
  {
    order: '04',
    name: 'Annotation',
    purpose: 'Primary workspace linking back to Raw_Data via formulas with structured dropdown labels.',
    keyFeatures: ['XLOOKUP / INDEX-MATCH', 'Data Validation Dropdowns', 'Conditional Formatting'],
  },
  {
    order: '05',
    name: 'Validation',
    purpose: 'Automated row-by-row integrity checks catching blanks, duplicates, and off-taxonomy entries.',
    keyFeatures: ['IF / IFS Logic', 'COUNTIF Exact Match', 'IFERROR Guards'],
  },
  {
    order: '06',
    name: 'Error_Log',
    purpose: 'Audit trail documenting 10 issues identified and corrected during secondary QA review.',
    keyFeatures: ['Severity Tags', 'Original vs Corrected Values', 'Resolution Notes'],
  },
  {
    order: '07',
    name: 'QA_Summary',
    purpose: 'Dynamic aggregation across languages, sentiments, intents, topics, difficulty, and errors.',
    keyFeatures: ['COUNTIF / COUNTIFS', 'SUMIF Totals', 'Honest Metric Disclosure'],
  },
  {
    order: '08',
    name: 'Dashboard',
    purpose: 'Recruiter-ready KPI overview, visual bar indicators, and PivotTable preparation notes.',
    keyFeatures: ['Formula-linked KPIs', 'Distribution Matrix', 'PivotTable Setup Guide'],
  },
];

export const REPORT_SECTIONS = [
  {
    heading: '1. Project Overview',
    body: [
      'This Independent Practice / Portfolio Project demonstrates an end-to-end Text Classification workflow built exclusively with standard office productivity tools: Microsoft Excel, Microsoft Word, and Microsoft PowerPoint (with Google Sheets and Docs compatibility).',
      'The objective is to replicate realistic AI data operations work: separating raw input records from annotated outputs, enforcing written label taxonomy through dropdown validation, running automated formula checks, and maintaining a traceable quality assurance error log.',
    ],
  },
  {
    heading: '2. Dataset Description & Provenance',
    body: [
      'The corpus contains 60 completely synthetic customer-facing text records spanning English (32 records, 53.3%) and Indonesian (28 records, 46.7%). Zero real customer information, proprietary transcripts, or personal data are included.',
      'Records cover five channels (App Store, Play Store, Live Chat, Email Form, Marketplace Review, and X / Public Post) and six operational domains: E-Commerce, Fintech_Banking, Telecommunications, Food_Delivery, Software_SaaS, and Travel_Logistics.',
    ],
  },
  {
    heading: '3. Methodology & Taxonomy Design',
    body: [
      'Each record is evaluated across five classification dimensions: Sentiment (4 classes), Intent (8 classes), Topic (6 classes), Text Category (5 classes), and Contextual Modifier (7 classes). Every record also carries a Difficulty tier (Straightforward, Moderate, Ambiguous, or Edge_Case) and a plain-language annotator reasoning note.',
      'Decision rules prioritize pragmatic intent over literal keyword sentiment so sarcastic praise, polite complaints, and colloquial Indonesian hedges are labeled consistently.',
    ],
  },
  {
    heading: '4. Annotation & Quality Assurance Process',
    body: [
      'Phase 1 populated the locked Raw_Data worksheet with unique IDs (TC-001 through TC-060). Phase 2 completed initial annotations inside the Annotation worksheet using Data Validation dropdowns sourced directly from Guidelines. Phase 3 executed row-level formula validation (IF, IFS, COUNTIF, IFERROR) inside Validation to check completeness, uniqueness, and exact label spelling.',
      'Phase 4 conducted a secondary self-QA audit focusing on edge cases, sarcasm markers, and domain boundaries. Ten findings (ERR-001 through ERR-010) were documented in Error_Log, resolved, and updated cleanly in the final Annotation output.',
    ],
  },
  {
    heading: '5. Key Findings & Analytical Observations',
    body: [
      'Contextual nuance drives the majority of classification revisions. Out of 10 logged QA entries, 7 involved sarcasm, colloquial hedging, polite complaint framing, or ambiguous sentiment boundaries, confirming that keyword matching alone fails frequently on real world bilingual feedback.',
      'Indonesian informal registers (such as "lumayan lah", "biasa banget sih", and "wah mantap sih") required explicit rule documentation to prevent neutral-bias mislabeling. Formula validation immediately caught a lowercase formatting drift ("travel_logistics") before finalization.',
    ],
  },
  {
    heading: '6. Challenges & Limitations',
    body: [
      'Because this is a single-annotator independent practice project using synthetic data, no external ground-truth labels or second independent annotator exist. Accordingly, accuracy, precision, recall, F1, and inter-annotator agreement (Cohen’s Kappa / Krippendorff’s Alpha) are intentionally NOT calculated or fabricated.',
      'Synthetic examples cannot capture every real-world typo, emoji sequence, or multi-turn conversation thread encountered in enterprise queues.',
    ],
  },
  {
    heading: '7. Practical Recommendations',
    body: [
      'Maintain a single-source-of-truth taxonomy tab wired directly into Excel Data Validation lists to eliminate capitalization and spelling drift.',
      'In team production environments, reserve 10 to 15% of each batch for blind dual annotation to compute genuine inter-annotator agreement, and update the Guidelines document immediately whenever ambiguous edge cases (such as EC-01 through EC-05) recur.',
    ],
  },
];

export const PRESENTATION_SLIDES = [
  {
    number: 1,
    title: 'Project 01: Bilingual Text Classification',
    subtitle: 'Independent Practice / Portfolio Project · AI Data Annotation & QA',
    bullets: [
      'Dataset: 60 synthetic records (32 English · 28 Indonesian)',
      'Tools: Microsoft Excel · Microsoft Word · Microsoft PowerPoint',
      'Focus: Multi-dimensional labeling, validation formulas, and QA traceability',
    ],
  },
  {
    number: 2,
    title: 'Objectives & Transparency Disclosure',
    subtitle: 'Built to demonstrate job-ready annotation discipline without fabricated metrics',
    bullets: [
      'Simulate real data operations workflow separating Raw Data from Annotations',
      'Handle straightforward, moderate, ambiguous, and sarcastic edge cases',
      'Explicit disclosure: Independent practice data, not real client work',
      'No fabricated accuracy, F1, or inter-annotator agreement scores',
    ],
  },
  {
    number: 3,
    title: 'End-to-End Annotation Workflow',
    subtitle: 'Five reproducible stages across Word guidelines and Excel workbooks',
    bullets: [
      '01. Define label taxonomy, inclusion/exclusion rules, and edge cases (Word)',
      '02. Lock synthetic input dataset in Raw_Data with unique IDs (TC-001 to TC-060)',
      '03. Annotate across 5 dimensions using dropdown Data Validation & reasoning notes',
      '04. Run automated IF / IFS / COUNTIF / IFERROR validation formulas',
      '05. Audit edge cases, log 10 QA revisions, and summarize findings on Dashboard',
    ],
  },
  {
    number: 4,
    title: 'Dataset Composition',
    subtitle: 'Balanced synthetic corpus across domains, languages, and channels',
    bullets: [
      '60 records total: 32 English (53.3%) and 28 Indonesian (46.7%)',
      '6 topics: E-Commerce, Fintech_Banking, Telecommunications, Food_Delivery, Software_SaaS, Travel_Logistics',
      '5 text categories: Customer_Support, Product_Review, Social_Media, App_Store_Review, Email_Ticket',
      'Includes code-switched text (e.g., Indonesian location inside English outage report)',
    ],
  },
  {
    number: 5,
    title: 'Five-Dimension Label Taxonomy',
    subtitle: 'Granular structured annotation for downstream NLP training',
    bullets: [
      'Sentiment: Positive · Negative · Neutral · Mixed',
      'Intent: Complaint · Technical_Support · Account_Issue · Purchase_Intent · Cancellation · Inquiry · Praise · Feedback',
      'Contextual: Literal · Sarcastic · Conditional · Comparative · Urgent · Implicit_Negative · Polite_Complaint',
      'Difficulty: Straightforward · Moderate · Ambiguous · Edge_Case',
    ],
  },
  {
    number: 6,
    title: 'Sample Annotations (EN & ID)',
    subtitle: 'Illustrative straightforward and nuanced examples from the dataset',
    bullets: [
      'TC-001 (EN): Fast checkout & instant invoice → Positive / Praise / E-Commerce / Literal',
      'TC-005 (EN): "Brilliant, maintenance during Friday payroll" → Negative / Complaint / Software_SaaS / Sarcastic',
      'TC-008 (ID): "Hebat banget kurirnya... kotak penyok. Keren!" → Negative / Complaint / Travel_Logistics / Sarcastic',
      'TC-017 (ID): "Lumayan lah buat harga segini..." → Mixed / Feedback / E-Commerce / Implicit_Negative',
    ],
  },
  {
    number: 7,
    title: 'Edge Cases & Decision Rules',
    subtitle: 'Explicit tie-breaking prevents arbitrary annotator drift',
    bullets: [
      'EC-01: Sarcasm overrides positive lexical keywords in both EN and ID',
      'EC-02: Praise + explicit feature gap retains Mixed sentiment to preserve signal',
      'EC-03: Assign Topic to primary transaction origin, not incidental payment words',
      'EC-04: Explicit conditional churn threats map to Cancellation intent',
      'EC-05: Indonesian colloquial hedges require pragmatic reading',
    ],
  },
  {
    number: 8,
    title: 'Quality Assurance & Error Log',
    subtitle: '10 documented findings identified and resolved after secondary review',
    bullets: [
      '100% of 60 records pass final Excel schema, uniqueness, and blank-check formulas',
      'Breakdown of logged issues: 1 Major (missed sarcasm), 5 Moderate, 4 Minor',
      'Automated validation caught lowercase formatting drift ("travel_logistics")',
      'Every revision preserves original value, corrected value, and rationale',
    ],
  },
  {
    number: 9,
    title: 'Key Findings & Limitations',
    subtitle: 'Evidence-backed observations from independent single-annotator practice',
    bullets: [
      'Finding: Pragmatic context, not vocabulary, drove 70% of secondary QA revisions',
      'Finding: Dropdown validation + COUNTIF checks prevent casing drift early',
      'Limitation: Synthetic single-annotator data precludes real IAA / precision / recall',
      'Next step in production: Dual blind review on 10 to 15% sample batches',
    ],
  },
  {
    number: 10,
    title: 'Deliverables & Portfolio Roadmap',
    subtitle: 'Ready for recruiter review and moving sequentially to Project 02',
    bullets: [
      'Deliverables: 8-sheet Excel workbook (.xlsx), Guidelines (.docx), Report (.docx), Deck (.pptx)',
      'Next planned module: Project 02: Named Entity Recognition (30 to 50 bilingual sentences)',
      'Full 6-project roadmap covers NER, AI Response Evaluation, Data QA, Fact Checking, and Indonesian NLP',
    ],
  },
];
