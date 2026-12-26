export type ProjectId = 'p01' | 'p02' | 'p03' | 'p04' | 'p05' | 'p06';

export interface NerEntity {
  text: string;
  type: 'PERSON' | 'ORG' | 'LOC' | 'DATE_TIME' | 'MONEY';
}

export interface NerRecord {
  id: string;
  language: 'EN' | 'ID';
  sourceDomain: string;
  rawText: string;
  entities: NerEntity[];
  taggedText: string;
  difficulty: 'Straightforward' | 'Moderate' | 'Ambiguous' | 'Edge_Case';
  reasoning: string;
  validationStatus: 'Valid' | 'Review_Needed';
  qcStatus: 'Approved' | 'Corrected_After_QA';
  qaNote?: string;
}

export interface AiEvalRecord {
  id: string;
  language: 'EN' | 'ID';
  category: string;
  prompt: string;
  responseA: string;
  responseB: string;
  factualA: number;
  factualB: number;
  relevanceA: number;
  relevanceB: number;
  completenessA: number;
  completenessB: number;
  clarityA: number;
  clarityB: number;
  instructionA: number;
  instructionB: number;
  winner: 'Response A' | 'Response B' | 'Tie';
  reasoning: string;
  qcStatus: 'Approved' | 'Corrected_After_QA';
  qaNote?: string;
}

export type QaDefectType =
  | 'None'
  | 'Missing_Value'
  | 'Duplicate_Record'
  | 'Incorrect_Label'
  | 'Inconsistent_Formatting'
  | 'Ambiguous_Annotation';

export interface DataQaRecord {
  id: string;
  batchDate: string;
  channel: string;
  language: 'EN' | 'ID';
  rawText: string;
  originalLabel: string;
  defectType: QaDefectType;
  severity: 'None' | 'Minor' | 'Moderate' | 'Major';
  correctedLabel: string;
  resolutionAction: string;
  qcStatus: 'Pass_No_Issue' | 'Remediated' | 'Duplicate_Removed';
}

export interface FactCheckRecord {
  id: string;
  language: 'EN' | 'ID';
  domain: string;
  claimText: string;
  subClaims: string;
  sourceReference: string;
  evidenceSummary: string;
  verdict: 'Supported' | 'Partially_Supported' | 'Refuted' | 'Unverifiable';
  sourceReliability: 'High' | 'Moderate' | 'Low';
  reasoning: string;
  qcStatus: 'Approved' | 'Corrected_After_QA';
  qaNote?: string;
}

export interface IndoNlpRecord {
  id: string;
  sourceChannel: string;
  register: 'Formal' | 'Semi_Formal' | 'Colloquial_Slang' | 'Code_Switched';
  rawText: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  emotion: 'Joy' | 'Anger' | 'Disappointment' | 'Trust' | 'Neutral' | 'Anxiety' | 'Frustration';
  isSarcasm: 'Yes' | 'No';
  toxicity: 'None' | 'Mild_Harsh' | 'Abusive';
  isSpam: 'Yes' | 'No';
  contextualMeaning: string;
  difficulty: 'Straightforward' | 'Moderate' | 'Ambiguous' | 'Edge_Case';
  qcStatus: 'Approved' | 'Corrected_After_QA';
  qaNote?: string;
}

export interface GenericQaLogEntry {
  errorId: string;
  recordId: string;
  category: string;
  severity: 'Minor' | 'Moderate' | 'Major';
  beforeValue: string;
  afterValue: string;
  note: string;
}

export interface GenericGuidelineItem {
  term: string;
  definition: string;
  rule: string;
  example: string;
}

export interface GenericReportSection {
  heading: string;
  body: string[];
}

export interface GenericSlide {
  number: number;
  title: string;
  subtitle: string;
  bullets: string[];
}

export interface ProjectSummaryInfo {
  id: ProjectId;
  number: string;
  shortTitle: string;
  title: string;
  recordCount: number;
  recordUnit: string;
  languages: string;
  filePrefix: string;
  description: string;
  scopeTags: string[];
  sheetNames: { name: string; purpose: string }[];
  guidelines: GenericGuidelineItem[];
  qaLog: GenericQaLogEntry[];
  reportSections: GenericReportSection[];
  slides: GenericSlide[];
}
