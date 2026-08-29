import type {
  AnalyticsQuestion,
  AnalyticsResponse,
} from "@/pages/survey/[id]/types";

interface TextAnalyticsProps {
  question: AnalyticsQuestion;
  responses: AnalyticsResponse[];
}

const TextAnalytics = ({
  question,
  responses,
}: TextAnalyticsProps) => {
  const answers = responses
    .flatMap((response) => response.response)
    .filter(
      (answer) => answer.questionId === question.id,
    )
    .map((answer) => answer.answer)
    .filter(
      (answer): answer is string =>
        typeof answer === "string" &&
        answer.trim() !== "",
    );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
          Text Question
        </p>

        <h3 className="mt-1 font-semibold text-slate-900">
          {question.label}
        </h3>
      </div>

      <div className="mt-5 space-y-2">
        {answers.length === 0 ? (
          <p className="text-sm text-slate-400">
            No responses yet.
          </p>
        ) : (
          answers.map((answer, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
            >
              {answer}
            </div>
          ))
        )}
      </div>

      <p className="mt-4 text-xs text-slate-400">
        {answers.length} response
        {answers.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
};

export default TextAnalytics;