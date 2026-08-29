import z from "zod";

export const questionConditionSchema = z.object({
  questionId: z.string().min(1, "Question is required"),
  operator: z.enum([
    "equals",
    "not_equals",
    "contains",
  ]),
  value: z.string().min(1, "Value is required"),
});

export const textQuestionSchema = z.object({
  id: z.number().optional(),
  clientId: z.string(),
  question: z.string().min(1, "Question is required"),
  type: z.literal("text"),
  required: z.boolean(),
  condition: questionConditionSchema.optional(),
  position: z.number().min(0),
});

export const multipleChoiceQuestionSchema = z.object({
  clientId: z.string(),
  id: z.number().optional(),
  question: z.string().min(1, "Question is required"),
  condition: questionConditionSchema.optional(),
  position: z.number().min(0),
  required: z.boolean(),
  type: z.literal("mcq"),
  options: z
    .array(z.string())
    .min(2, "At least two options are required")
    .max(10, "Maximum 10 options allowed"),
});

export const checkboxQuestionSchema = z.object({
  clientId: z.string(),
  id: z.number().optional(),
  question: z.string().min(1, "Question is required"),
  condition: questionConditionSchema.optional(),
  position: z.number().min(0),
  required: z.boolean(),
  type: z.literal("check_box"),
  options: z
    .array(z.string())
    .min(2, "At least two options are required")
    .max(10, "Maximum 10 options allowed"),
});

export const ratingQuestionSchema = z.object({
  clientId: z.string(),
  id: z.number().optional(),
  question: z.string().min(1, "Question is required"),
  condition: questionConditionSchema.optional(),
  position: z.number().min(0),
  type: z.literal("rating"),
  options: z
    .array(z.string())
    .length(2, "Rating must have minimum and maximum values"),
  required: z.boolean(),
});

export const sruveyQuestionSchema = z.discriminatedUnion("type", [
  textQuestionSchema,
  multipleChoiceQuestionSchema,
  checkboxQuestionSchema,
  ratingQuestionSchema,
]);

export const questionsSchema = z.object({
  questions: z
    .array(sruveyQuestionSchema)
    .min(1, "At least one question is required"),
});

export const surveySchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
});

export type SurveyDetailsForm = z.infer<typeof surveySchema>;
export type SurveyQuestion = z.infer<typeof sruveyQuestionSchema>;
export type TextQuestion = z.infer<typeof textQuestionSchema>;
export type MultipleChoiceQuestion = z.infer<
  typeof multipleChoiceQuestionSchema
>;
export type CheckboxQuestion = z.infer<typeof checkboxQuestionSchema>;
export type RatingQuestion = z.infer<typeof ratingQuestionSchema>;
export type QuestionsForm = z.infer<typeof questionsSchema>;
export type QuestionCondition = z.infer<typeof questionConditionSchema>;