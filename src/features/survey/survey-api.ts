import { api } from "@/lib/api";

import type { SurveyDetailsForm } from "@/schema/admin/survey-schema";

import type { IQuestion, ISurvey, QuestionType,  } from "./survey-types";
import type { SurveyAnalyticsApiResponse } from "@/pages/survey/[id]/types";

export const createSurvey = async (data: SurveyDetailsForm) => {
  return api<{ data: ISurvey }>("/survey", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const findSurvey = async (id: string) => {
  return api<{ data: ISurvey }>(`/survey/${id}`, {
    method: "GET",
  });
};

export const findMySurveys = async () => {
  return api<{ data: ISurvey[] }>("/survey", {
    method: "GET",
  });
};

export const createQuestion = async (data: {
  surveyId: string;
  type: QuestionType;
  label: string;
  position: number;
  required: boolean;
  clientId:string;
  options?: unknown;
  condition?: unknown;
}) => {
  return api<{ data: IQuestion }>("/survey/question", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const deleteSurvey = async (id: string) => {
  return api<{ data: ISurvey }>(`/survey/${id}`, {
    method: "DELETE",
  });
};

export const deleteQuestion = async (id: number) => {
  return api<{ data: IQuestion }>(`/survey/question/${id}`, {
    method: "DELETE",
  });
};

export const submitResponse = async (data: {
  surveyId: string;
  answers: unknown;
}) => {
  return api("/response", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const getSurveyAnalytics = async (surveyId: string) => {
  return api<{ data: SurveyAnalyticsApiResponse }>(`/survey/analytics/${surveyId}`, {
    method: "GET",
  });
};
