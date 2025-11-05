export type MbtiDimension = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface QuestionOption {
  text: string;
  type: MbtiDimension;
}

export interface Question {
  question: string;
  options: [QuestionOption, QuestionOption];
}

export interface MbtiResult {
  mbtiType: string;
  title: string;
  introduction: string;
  careerStrengths: string[];
  recommendedCareers: string[];
  skillsToDevelop: string[];
  topCompanies: { name: string; field: string }[];
  famousPeople: string[];
  conclusion: string;
}
