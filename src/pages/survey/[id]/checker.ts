import type { QuestionCondition } from "@/schema/admin/survey-schema";
import type { Answers, AnswerValue } from "./types";

const normalizeToArray = (value: AnswerValue | undefined): string[] => {
  if (value === undefined || value === null) return [];
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (typeof value === "string" && value.trim() === "") return [];
  return [String(value)];
};


export const evaluateCondition = (
  condition: QuestionCondition | null | undefined,
  answers: Answers,
  clientIdToQuestionId: Record<string, number>,
): boolean => {
  if (!condition) {
    return true; 
  }

  const sourceQuestionId = clientIdToQuestionId[condition.questionId];

  if (sourceQuestionId === undefined) {
    return true;
  }

  const answerValues = normalizeToArray(answers[sourceQuestionId]).map((v) =>
    v.trim().toLowerCase(),
  );

  if (answerValues.length === 0) {
    return false;
  }

  const target = condition.value.trim().toLowerCase();

  switch (condition.operator) {
    case "equals":
      return answerValues.some((value) => value === target);

    case "not_equals":
      return answerValues.every((value) => value !== target);

    case "contains":
      return answerValues.some((value) => value.includes(target));

    default:
      return true;
  }
};