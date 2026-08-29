export type SurveyRendererQuestion = {
  id: number;
  label: string;
  type: "text" | "mcq" | "check_box" | "rating";
  options?: string[] | null;
  required: boolean;
  clientId:string;
  position: number;
  condition?: unknown;
};

export type AnswerValue = string | string[];

export type Answers = Record<number, AnswerValue>;

export interface QuestionRendererProps {
  question: SurveyRendererQuestion;
  value: string | string[];
  onAnswer: (
    questionId: number,
    answer: AnswerValue,
  ) => void;
}

export type AnalyticsQuestionType =
  | "text"
  | "mcq"
  | "check_box"
  | "rating";

export interface AnalyticsQuestion {
  id: number;
  label: string;
  type: AnalyticsQuestionType;
  options: string[] | null;
  required: boolean;
  condition: unknown;
  position: number;
  surveyId: string;
}

export interface AnalyticsAnswer {
  questionId: number;
  answer: string | string[] | null;
}

export interface AnalyticsResponse {
  id: number;
  response: AnalyticsAnswer[];
  createdAt: string;
}

export interface SurveyAnalytics {
  id: string;
  title: string;
  description: string;
  questions: AnalyticsQuestion[];
  responses: AnalyticsResponse[];
}

export interface SurveyAnalyticsApiResponse {
  message: string;
  data: SurveyAnalytics;
}

export interface QuestionCondition {
  questionId: string;
  operator: "equals" | "not_equals" | "contains";
  value: string;
}
