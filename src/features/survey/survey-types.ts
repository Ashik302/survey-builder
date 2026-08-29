export type QuestionType =
  | "mcq"
  | "check_box"
  | "text"
  | "rating";

export interface IQuestion {
  id: number;
  surveyId: string;
  type: QuestionType;
  label: string;
  position: number;
  required: boolean;
  options?: unknown;
  clientId:String;
  condition?: unknown;
}

export interface ISurvey {
  id: string;
  title: string;
  description: string;
  response_count: number;
  questions: IQuestion[];
}

export interface SurveyAnalytics {
  survey_id: string;
  title: string;
  total_responses: number;
  questions: SurveyQuestionAnalytics[];
}

export interface SurveyQuestionAnalytics {
  question_id: number;
  label: string;
  type: "text" | "mcq" | "check_box" | "rating";
  position: number;
  counts?: Record<string, number>;
  average?: number;
  answers?: string[];
}
