import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { QuestionCondition } from "@/schema/admin/survey-schema";

export type ConditionOperator = "equals" | "not_equals" | "contains";

interface ConditionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCondition: QuestionCondition | undefined;
  questions: Array<{
    clientId: string;
    label: string;
  }>;
  currentQuestionId: string;
  onSave: (condition: QuestionCondition) => void;
  onRemove: () => void;
}

const EMPTY_CONDITION: QuestionCondition = {
  questionId: "",
  operator: "equals",
  value: "",
};

const ConditionModal = ({
  open,
  onOpenChange,
  initialCondition,
  questions,
  currentQuestionId,
  onSave,
  onRemove,
}: ConditionModalProps) => {
  const [questionId, setQuestionId] = useState("");
  const [operator, setOperator] = useState<ConditionOperator>("equals");
  const [value, setValue] = useState("");
  const [errors, setErrors] = useState<{
    questionId?: string;
    value?: string;
  }>({});

  useEffect(() => {
    if (open) {
      const source = initialCondition ?? EMPTY_CONDITION;
      setQuestionId(source.questionId);
      setOperator(source.operator as ConditionOperator);
      setValue(source.value);
      setErrors({});
    }
  }, [open, initialCondition]);

  const availableQuestions = questions.filter(
    (question) => question.clientId !== currentQuestionId,
  );

  const handleSave = () => {
    const nextErrors: typeof errors = {};

    if (!questionId) {
      nextErrors.questionId = "Question is required";
    }

    if (!value.trim()) {
      nextErrors.value = "Value is required";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({ questionId, operator, value });
    onOpenChange(false);
  };

  const handleRemove = () => {
    onRemove();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Question Condition</DialogTitle>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label>When question</Label>

            <select
              value={questionId}
              onChange={(e) => setQuestionId(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="" disabled>
                Select a question
              </option>

              {availableQuestions.map((question) => (
                <option key={question.clientId} value={question.clientId}>
                  {question.label || "Untitled question"}
                </option>
              ))}
            </select>

            {errors.questionId && (
              <p className="text-sm text-red-500">{errors.questionId}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Operator</Label>

            <select
              value={operator}
              onChange={(e) =>
                setOperator(e.target.value as ConditionOperator)
              }
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="equals">Equals</option>
              <option value="not_equals">Not equals</option>
              <option value="contains">Contains</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label>Value</Label>

            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter value"
            />

            {errors.value && (
              <p className="text-sm text-red-500">{errors.value}</p>
            )}
          </div>
        </div>

        <DialogFooter>
          {initialCondition && (
            <Button
              type="button"
              variant="ghost"
              className="mr-auto text-red-600 hover:text-red-700"
              onClick={handleRemove}
            >
              Remove condition
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            type="button"
            className="bg-blue-500 text-white"
            onClick={handleSave}
          >
            Save Condition
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConditionModal;