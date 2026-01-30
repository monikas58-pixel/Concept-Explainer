
export interface ConceptExplanation {
  concept: string;
  simpleExplanation: string;
  technicalExplanation: string;
  interviewExplanation: string;
  examples: string[];
  keyPoints: string[];
}

export enum ExplanationLevel {
  ALL = 'all',
  SIMPLE = 'simple',
  TECHNICAL = 'technical',
  INTERVIEW = 'interview'
}

export interface ExplanationRequest {
  concept: string;
  level: ExplanationLevel;
}
