import {
  ClipboardList,
  Copy,
  ExternalLink,
  MessageSquare,
  Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

import TextAnalytics from "./components/text-analytics";
import MultipleChoiceAnalytics from "./components/mcq-analytics";
import CheckboxAnalytics from "./components/check-box-analytics";
import RatingAnalytics from "./components/rating-analytics";
import StatsCard from "./components/stats-card";

import { useSurveyAnalyticsQuery } from "@/features/survey/survey-hooks";
import type { SurveyAnalytics } from "@/pages/survey/[id]/types";

const SurveyAnalytics = () => {
  const { id } = useParams<{
    id: string;
  }>();

  const {
    data,
    isLoading,
    isError,
  } = useSurveyAnalyticsQuery(id!);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-7xl">
          Loading analytics...
        </div>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-red-500">
            Unable to load analytics.
          </p>
        </div>
      </div>
    );
  }

  const survey: SurveyAnalytics = data.data as any;

  const totalResponses =
    survey.responses.length;

  const totalQuestions =
    survey.questions.length;

  const requiredQuestions =
    survey.questions.filter(
      (question) => question.required,
    ).length;

  const questions = [...survey.questions].sort(
    (a, b) => a.position - b.position,
  );

  const liveLink = `${window.location.origin}/survey/${id}`;

  const copySurveyLink = async () => {
    try {
      await navigator.clipboard.writeText(liveLink);

      toast.success("Survey link copied!");
    } catch (error) {
      console.error(
        "Failed to copy survey link:",
        error,
      );

      toast.error("Failed to copy survey link.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl space-y-8 p-6">


        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Link
                to="/admin"
                className="hover:text-slate-900"
              >
                Surveys
              </Link>

              <span>/</span>

              <span>Analytics</span>
            </div>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {survey.title}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              {survey.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">

            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <ExternalLink className="size-4" />
              Open Survey
            </a>


            <button
              type="button"
              onClick={copySurveyLink}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
            >
              <Copy className="size-4" />
              Copy Link
            </button>


            <Link
              to="/admin"
              className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            >
              Back to Surveys
            </Link>
          </div>
        </div>


        <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-blue-600">
            Public Survey Link
          </p>

          <div className="flex items-center gap-3">
            <input
              readOnly
              value={liveLink}
              className="min-w-0 flex-1 rounded-md border border-blue-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none"
            />

            <button
              type="button"
              onClick={copySurveyLink}
              className="rounded-md bg-blue-600 p-2 text-white hover:bg-blue-700"
              title="Copy survey link"
            >
              <Copy className="size-4" />
            </button>
          </div>
        </div>


        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatsCard
            title="Total Responses"
            value={totalResponses}
            description="Responses submitted"
            icon={Users}
          />

          <StatsCard
            title="Total Questions"
            value={totalQuestions}
            description="Questions in survey"
            icon={ClipboardList}
          />

          <StatsCard
            title="Required Questions"
            value={requiredQuestions}
            description="Mandatory questions"
            icon={MessageSquare}
          />
        </div>


        <div>
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Question Insights
            </h2>

            <p className="text-sm text-slate-500">
              Breakdown of submitted responses
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {questions.map((question) => {
              switch (question.type) {
                case "text":
                  return (
                    <TextAnalytics
                      key={question.id}
                      question={question}
                      responses={survey.responses}
                    />
                  );

                case "mcq":
                  return (
                    <MultipleChoiceAnalytics
                      key={question.id}
                      question={question}
                      responses={survey.responses}
                    />
                  );

                case "check_box":
                  return (
                    <CheckboxAnalytics
                      key={question.id}
                      question={question}
                      responses={survey.responses}
                    />
                  );

                case "rating":
                  return (
                    <RatingAnalytics
                      key={question.id}
                      question={question}
                      responses={survey.responses}
                    />
                  );

                default:
                  return null;
              }
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SurveyAnalytics;