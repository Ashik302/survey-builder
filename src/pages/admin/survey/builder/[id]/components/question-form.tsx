import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { toast } from "sonner";

import {
  questionsSchema,
  type QuestionsForm,
  type QuestionCondition,
} from "@/schema/admin/survey-schema";

import {
  useCreateQuestionMutation,
  useDeleteQuestionMutation,
} from "@/features/survey/survey-hooks";

import TextQuestionForm from "./text-question";
import MultipleChoiceQuestionForm from "./mcq-question";
import CheckboxQuestionForm from "./check-box";
import RatingQuestionForm from "./rating";

import type { Control, UseFormSetValue } from "react-hook-form";
import { createClientId } from "@/lib/utils";
import { useState } from "react";
import ConditionModal from "./condition-modal";

export interface QuestionFormChildProps {
  index: number;
  control: Control<QuestionsForm>;
  questions: QuestionsForm["questions"];
  setValue: UseFormSetValue<QuestionsForm>;
  onDelete: () => void;
  onAddCondition: () => void;
}

interface QuestionFormProps {
  questions: QuestionsForm["questions"];
  surveyId: string;
}

const QuestionForm = ({ questions, surveyId }: QuestionFormProps) => {
  const navigate = useNavigate();

  const [conditionQuestionIndex, setConditionQuestionIndex] = useState<
    number | null
  >(null);

  // clientId -> condition. Fully independent of react-hook-form.
  const [conditions, setConditions] = useState<
    Record<string, QuestionCondition>
  >(() => {
    const initial: Record<string, QuestionCondition> = {};
    for (const question of questions) {
      if (question.condition && question.clientId) {
        initial[question.clientId] = question.condition;
      }
    }
    return initial;
  });

  // NOTE: questionsSchema still allows an optional `condition` per question,
  // but we never write into that RHF field anymore — conditions live only
  // in `conditions` state and get merged in at submit time.
  const normalizedQuestions = questions.map((question) => ({
    ...question,
    condition: undefined,
  }));

  const form = useForm<QuestionsForm>({
    resolver: zodResolver(questionsSchema),
    defaultValues: {
      questions: normalizedQuestions,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  const createQuestionMutation = useCreateQuestionMutation();
  const deleteQuestionMutation = useDeleteQuestionMutation();

  const addTextQuestion = () => {
    append({
      id: undefined,
      clientId: createClientId(),
      question: "",
      type: "text",
      required: false,
      position: fields.length,
    });
  };

  const addMultipleChoiceQuestion = () => {
    append({
      id: undefined,
      clientId: createClientId(),
      question: "",
      type: "mcq",
      required: false,
      position: fields.length,
      options: ["", ""],
    });
  };

  const addCheckboxQuestion = () => {
    append({
      id: undefined,
      clientId: createClientId(),
      question: "",
      type: "check_box",
      required: false,
      position: fields.length,
      options: ["", ""],
    });
  };

  const addRatingQuestion = () => {
    append({
      id: undefined,
      clientId: createClientId(),
      question: "",
      type: "rating",
      required: false,
      position: fields.length,
      options: ["1", "5"],
    });
  };

  const deleteQuestion = async (index: number) => {
    const question = form.getValues(`questions.${index}`);

    if (question.id) {
      try {
        await deleteQuestionMutation.mutateAsync(Number(question.id));
        toast.success("Question deleted successfully");
      } catch (error) {
        console.error("Failed to delete question:", error);
        toast.error("Failed to delete question");
        return;
      }
    }

    // Clean up any stored condition for this question, and any conditions
    // elsewhere that pointed at it.
    setConditions((prev) => {
      const next = { ...prev };
      delete next[question.clientId];

      for (const key of Object.keys(next)) {
        if (next[key].questionId === question.clientId) {
          delete next[key];
        }
      }

      return next;
    });

    remove(index);
  };

  const handleAddCondition = (index: number) => {
    setConditionQuestionIndex(index);
  };

  const handleSaveCondition = (condition: QuestionCondition) => {
    if (conditionQuestionIndex === null) return;

    const clientId = form.getValues(
      `questions.${conditionQuestionIndex}.clientId`,
    );

    setConditions((prev) => ({
      ...prev,
      [clientId]: condition,
    }));
  };

  const handleRemoveCondition = () => {
    if (conditionQuestionIndex === null) return;

    const clientId = form.getValues(
      `questions.${conditionQuestionIndex}.clientId`,
    );

    setConditions((prev) => {
      const next = { ...prev };
      delete next[clientId];
      return next;
    });
  };

  const onSubmit = async (data: QuestionsForm) => {
    try {
      const newQuestions = data.questions.filter((question) => !question.id);


      await Promise.all(
        newQuestions.map((question) =>
          createQuestionMutation.mutateAsync({
            surveyId,
            type: question.type,
            label: question.question,
            clientId: question.clientId,
            position: question.position,
            required: question.required,
            options: "options" in question ? question.options : undefined,
            condition: conditions[question.clientId],
          }),
        ),
      );

      toast.success("Questions saved successfully");
      navigate("/admin/");
    } catch (error) {
      console.error("Failed to save questions:", error);
      toast.error("Failed to save questions. Please try again.");
    }
  };

  const activeQuestionClientId =
    conditionQuestionIndex !== null
      ? form.getValues(`questions.${conditionQuestionIndex}.clientId`)
      : "";

  return (
    <Form {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault(); 
        }}
        className="space-y-6"
      >
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={addTextQuestion}>
            Add Text
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={addMultipleChoiceQuestion}
          >
            Add Multiple Choice
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={addCheckboxQuestion}
          >
            Add Checkbox
          </Button>

          <Button type="button" variant="outline" onClick={addRatingQuestion}>
            Add Rating
          </Button>
        </div>

        <div className="space-y-4">
          {fields.map((field, index) => {
            switch (field.type) {
              case "text":
                return (
                  <TextQuestionForm
                    key={field.id}
                    index={index}
                    control={form.control}
                    questions={form.watch("questions")}
                    setValue={form.setValue}
                    onDelete={() => deleteQuestion(index)}
                    onAddCondition={() => handleAddCondition(index)}
                  />
                );

              case "mcq":
                return (
                  <MultipleChoiceQuestionForm
                    key={field.id}
                    index={index}
                    questions={form.watch("questions")}
                    control={form.control}
                    setValue={form.setValue}
                    onDelete={() => deleteQuestion(index)}
                    onAddCondition={() => handleAddCondition(index)}
                  />
                );

              case "check_box":
                return (
                  <CheckboxQuestionForm
                    key={field.id}
                    index={index}
                    questions={form.watch("questions")}
                    control={form.control}
                    onAddCondition={() => handleAddCondition(index)}
                    setValue={form.setValue}
                    onDelete={() => deleteQuestion(index)}
                  />
                );

              case "rating":
                return (
                  <RatingQuestionForm
                    key={field.id}
                    index={index}
                    onAddCondition={() => handleAddCondition(index)}
                    questions={form.watch("questions")}
                    control={form.control}
                    setValue={form.setValue}
                    onDelete={() => deleteQuestion(index)}
                  />
                );

              default:
                return null;
            }
          })}
        </div>

        <div className="flex justify-end">
          <Button
            type="button"
            className="rounded-sm bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            disabled={
              createQuestionMutation.isPending ||
              deleteQuestionMutation.isPending
            }
            onClick={form.handleSubmit(onSubmit, (errors) => {
              console.error("Validation errors:", errors);
              toast.error("Please fix the validation errors.");
            })}
          >
            {createQuestionMutation.isPending ? "Saving..." : "Save Questions"}
          </Button>
        </div>

        <ConditionModal
          open={conditionQuestionIndex !== null}
          onOpenChange={(open) => {
            if (!open) setConditionQuestionIndex(null);
          }}
          initialCondition={conditions[activeQuestionClientId]}
          questions={form.watch("questions").map((question) => ({
            clientId: question.clientId,
            label: question.question,
          }))}
          currentQuestionId={activeQuestionClientId}
          onSave={handleSaveCondition}
          onRemove={handleRemoveCondition}
        />
      </form>
    </Form>
  );
};

export default QuestionForm;