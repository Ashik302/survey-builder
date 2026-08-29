import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  useFindSurveyQuery,
  useSubmitResponse,
} from "@/features/survey/survey-hooks";

import type {
  Answers,
  AnswerValue,
  SurveyRendererQuestion,
} from "./types";

import TextQuestionRenderer from "./components/text-renderer";
import MultipleChoiceQuestionRenderer from "./components/mcq-renderer";
import CheckboxQuestionRenderer from "./components/check-box-renderer";
import RatingQuestionRenderer from "./components/rating-render";
import { evaluateCondition } from "./checker";

const Survey = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data,
    isLoading,
    isError,
  } = useFindSurveyQuery(id!);

  const submitResponseAnswer = useSubmitResponse();

  const [answers, setAnswers] = useState<Answers>({});

  const [submitError, setSubmitError] =
    useState<string | null>(null);

  const [missingQuestionId, setMissingQuestionId] =
    useState<number | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [submissionSuccess, setSubmissionSuccess] =
    useState(false);

  const survey = data?.data;

  const questions: SurveyRendererQuestion[] =
    (survey?.questions ?? []) as any;

  const sortedQuestions = useMemo(
    () =>
      [...questions].sort(
        (a, b) => a.position - b.position,
      ),
    [questions],
  );

  const clientIdToQuestionId = useMemo(() => {
    const map: Record<string, number> = {};

    for (const question of questions) {
      map[question.clientId] = question.id;
    }

    return map;
  }, [questions]);

  const visibleQuestions = useMemo(
    () =>
      sortedQuestions.filter((question) =>
        evaluateCondition(
          question.condition as any,
          answers,
          clientIdToQuestionId,
        ),
      ),
    [
      sortedQuestions,
      answers,
      clientIdToQuestionId,
    ],
  );
  const visibleQuestionIds = useMemo(
    () =>
      new Set(
        visibleQuestions.map(
          (question) => question.id,
        ),
      ),
    [visibleQuestions],
  );

  useEffect(() => {
    if (!id || !questions.length) {
      return;
    }

    const storageKey = `survey_answers_${id}`;

    const savedAnswers =
      localStorage.getItem(storageKey);

    if (!savedAnswers) {
      return;
    }

    try {
      const parsedAnswers =
        JSON.parse(savedAnswers) as Answers;

      const validAnswers: Answers = {};

      questions.forEach((question) => {
        if (
          parsedAnswers[question.id] !== undefined
        ) {
          validAnswers[question.id] =
            parsedAnswers[question.id];
        }
      });

      setAnswers(validAnswers);
    } catch (error) {
      console.error(
        "Failed to restore survey answers:",
        error,
      );

      localStorage.removeItem(storageKey);
    }
  }, [id, questions]);

  useEffect(() => {
    setAnswers((previous) => {
      let changed = false;

      const next: Answers = {};

      for (const [key, value] of Object.entries(
        previous,
      )) {
        const questionId = Number(key);

        if (visibleQuestionIds.has(questionId)) {
          next[questionId] = value;
        } else {
          changed = true;
        }
      }

      if (!changed) {
        return previous;
      }

      if (id) {
        localStorage.setItem(
          `survey_answers_${id}`,
          JSON.stringify(next),
        );
      }

      return next;
    });

  }, [visibleQuestionIds, id]);

  const requiredQuestionIds = useMemo(
    () =>
      visibleQuestions
        .filter(
          (question) => question.required,
        )
        .map(
          (question) => question.id,
        ),
    [visibleQuestions],
  );

  
  const handleAnswer = (
    questionId: number,
    answer: AnswerValue,
  ) => {
    setAnswers((previous) => {
      const updatedAnswers = {
        ...previous,
        [questionId]: answer,
      };

     
      if (id) {
        localStorage.setItem(
          `survey_answers_${id}`,
          JSON.stringify(updatedAnswers),
        );
      }

      return updatedAnswers;
    });
    if (missingQuestionId === questionId) {
      setMissingQuestionId(null);
      setSubmitError(null);
    }
  };

  const isAnswerEmpty = (
    answer: AnswerValue | undefined,
  ) => {
    if (answer === undefined) {
      return true;
    }

    if (typeof answer === "string") {
      return answer.trim() === "";
    }

    return answer.length === 0;
  };

  const handleSubmit = async () => {
    setSubmitError(null);
    setMissingQuestionId(null);
    setIsSubmitting(true);

    const missingRequiredQuestionId =
      requiredQuestionIds.find(
        (questionId) =>
          isAnswerEmpty(
            answers[questionId],
          ),
      );

    if (
      missingRequiredQuestionId !==
      undefined
    ) {
      const missingQuestion =
        questions.find(
          (question) =>
            question.id ===
            missingRequiredQuestionId,
        );

      setMissingQuestionId(
        missingRequiredQuestionId,
      );

      setSubmitError(
        missingQuestion
          ? `"${missingQuestion.label}" is required.`
          : "Please complete all required questions.",
      );

      setIsSubmitting(false);

      return;
    }

    if (!id) {
      setSubmitError(
        "Survey ID is missing.",
      );

      setIsSubmitting(false);

      return;
    }

    try {
      const submission = {
        surveyId: id,

        answers: visibleQuestions.map(
          (question) => ({
            questionId: question.id,

            answer:
              answers[question.id] ??
              null,
          }),
        ),
      };

      console.log(
        "SUBMISSION:",
        submission,
      );

      await submitResponseAnswer.mutateAsync(
        submission,
      );

      localStorage.removeItem(
        `survey_answers_${id}`,
      );

      setAnswers({});

      setSubmissionSuccess(true);

      console.log(
        "Survey submitted successfully",
      );
    } catch (error) {
      console.error(
        "Survey submission failed:",
        error,
      );

      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong while submitting the survey.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        Loading survey...
      </div>
    );
  }

  if (isError || !survey) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <p className="text-red-500">
          Unable to load this survey.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-8">

        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">
            {survey.title}
          </h1>

          <p className="text-slate-500">
            {survey.description}
          </p>
        </div>


        <div className="space-y-6">
          {visibleQuestions.map(
            (question) => {
              const value =
                answers[question.id] ??
                (question.type ===
                "check_box"
                  ? []
                  : "");

              switch (question.type) {
                case "text":
                  return (
                    <TextQuestionRenderer
                      key={question.id}
                      question={question}
                      value={value}
                      onAnswer={handleAnswer}
                    />
                  );

                case "mcq":
                  return (
                    <MultipleChoiceQuestionRenderer
                      key={question.id}
                      question={question}
                      value={value}
                      onAnswer={handleAnswer}
                    />
                  );

                case "check_box":
                  return (
                    <CheckboxQuestionRenderer
                      key={question.id}
                      question={question}
                      value={value}
                      onAnswer={handleAnswer}
                    />
                  );

                case "rating":
                  return (
                    <RatingQuestionRenderer
                      key={question.id}
                      question={question}
                      value={value}
                      onAnswer={handleAnswer}
                    />
                  );

                default:
                  return null;
              }
            },
          )}
        </div>


        {submitError && (
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {submitError}
          </div>
        )}


        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? "Submitting..."
              : "Submit Survey"}
          </button>
        </div>
      </div>


      <Dialog
        open={submissionSuccess}
        onOpenChange={setSubmissionSuccess}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <DialogTitle className="text-2xl font-semibold text-slate-900">
              Thank You! 🎉
            </DialogTitle>

            <DialogDescription className="pt-2 text-base text-slate-500">
              Your response has been
              successfully submitted.
              We appreciate you taking the
              time to complete this survey.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="sm:justify-center">
            <button
              type="button"
              onClick={() =>
                setSubmissionSuccess(false)
              }
              className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Done
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Survey;