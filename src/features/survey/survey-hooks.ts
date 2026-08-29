import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createQuestion,
  createSurvey,
  deleteQuestion,
  deleteSurvey,
  findMySurveys,
  findSurvey,
  getSurveyAnalytics,
  submitResponse,
} from "./survey-api";

import type { SurveyDetailsForm } from "@/schema/admin/survey-schema";

import type { QuestionType } from "./survey-types";

export const useCreateSurveyMutation = () => {
  return useMutation({
    mutationFn: (data: SurveyDetailsForm) => createSurvey(data),
  });
};

export const useFindSurveyQuery = (id: string) => {
  return useQuery({
    queryKey: ["survey", id],
    queryFn: () => findSurvey(id),
    enabled: !!id,
  });
};

export const useMySurveysQuery = () => {
  return useQuery({
    queryKey: ["surveys", "my"],
    queryFn: findMySurveys,
  });
};

export const useCreateQuestionMutation = () => {
  return useMutation({
    mutationFn: (data: {
      surveyId: string;
      type: QuestionType;
      label: string;
      position: number;
      required: boolean;
      clientId:string;
      options?: unknown;
      condition?: unknown;
    }) => createQuestion(data),
  });
};

export const useDeleteSurveyMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSurvey(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["surveys", "my"],
      });
    },
  });
};

export const useDeleteQuestionMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteQuestion(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["survey"],
      });
    },
  });
};

export const useSubmitResponse = () => {
  return useMutation({
    mutationFn: (data: {
      surveyId: string;
      answers: unknown;
    }) => submitResponse(data),
  });
};

export const useSurveyAnalyticsQuery = (
  surveyId: string,
) => {
  return useQuery({
    queryKey: ["survey-analytics", surveyId],
    queryFn: () =>
      getSurveyAnalytics(surveyId),
    enabled: !!surveyId,
  });
};
