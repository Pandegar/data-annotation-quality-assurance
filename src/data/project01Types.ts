export type LanguageCode = 'EN' | 'ID';

export type SentimentLabel = 'Positive' | 'Negative' | 'Neutral' | 'Mixed';

export type IntentLabel =
  | 'Complaint'
  | 'Inquiry'
  | 'Purchase_Intent'
  | 'Praise'
  | 'Cancellation'
  | 'Technical_Support'
  | 'Feedback'
  | 'Account_Issue';

export type TopicLabel =
  | 'E-Commerce'
  | 'Fintech_Banking'
  | 'Telecommunications'
  | 'Food_Delivery'
  | 'Software_SaaS'
  | 'Travel_Logistics';

export type CategoryLabel =
  | 'Customer_Support'
  | 'Product_Review'
  | 'Social_Media'
  | 'App_Store_Review'
  | 'Email_Ticket';

export type ContextualLabel =
  | 'Literal'
  | 'Sarcastic'
  | 'Conditional'
  | 'Comparative'
  | 'Urgent'
  | 'Implicit_Negative'
  | 'Polite_Complaint';

export type DifficultyTier = 'Straightforward' | 'Moderate' | 'Ambiguous' | 'Edge_Case';

export type ValidationStatus = 'Valid' | 'Review_Needed';

export type QcStatus = 'Approved' | 'Corrected_After_QA' | 'Escalated_Resolved';

export interface ClassificationRecord {
  id: string;
  receivedDate: string;
  sourceChannel: string;
  language: LanguageCode;
  rawText: string;
  sentiment: SentimentLabel;
  intent: IntentLabel;
  topic: TopicLabel;
  category: CategoryLabel;
  contextual: ContextualLabel;
  difficulty: DifficultyTier;
  annotatorReasoning: string;
  validationStatus: ValidationStatus;
  qcStatus: QcStatus;
  qaNote?: string;
}

export type ErrorClassification =
  | 'Missed Sarcasm'
  | 'Taxonomy Misapplication'
  | 'Overlooked Primary Intent'
  | 'Contextual Misread'
  | 'Formatting Inconsistency'
  | 'Ambiguous Boundary Case';

export interface QaErrorLogEntry {
  errorId: string;
  recordId: string;
  fieldAffected: 'Sentiment' | 'Intent' | 'Topic' | 'Category' | 'Contextual' | 'Formatting';
  errorType: ErrorClassification;
  severity: 'Minor' | 'Moderate' | 'Major';
  originalValue: string;
  correctedValue: string;
  detectedBy: string;
  resolutionNote: string;
  status: 'Resolved';
}

export interface TaxonomyItem {
  dimension: string;
  label: string;
  definition: string;
  inclusionRule: string;
  exclusionRule: string;
  example: string;
}

export interface EdgeCaseRule {
  caseId: string;
  title: string;
  rule: string;
  exampleText: string;
  correctLabel: string;
  incorrectLabel: string;
  rationale: string;
}

export interface ProjectRoadmapItem {
  number: string;
  title: string;
  status: 'Completed' | 'Planned Next';
  datasetTarget: string;
  scope: string[];
  summary: string;
}
