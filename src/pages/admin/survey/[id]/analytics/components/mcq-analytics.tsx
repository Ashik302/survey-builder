import type {
  AnalyticsQuestion,
  AnalyticsResponse,
} from "@/pages/survey/[id]/types";

interface MultipleChoiceAnalyticsProps {
  question: AnalyticsQuestion;
  responses: AnalyticsResponse[];
}

const MultipleChoiceAnalytics = ({
  question,
  responses,
}: MultipleChoiceAnalyticsProps) => {
  const options = question.options ?? [];

  const counts = options.reduce(
    (result, option) => {
      result[option] = 0;
      return result;
    },
    {} as Record<string, number>,
  );

  responses.forEach((response) => {
    const answer = response.response.find(
      (item) =>
        item.questionId === question.id,
    )?.answer;

    if (typeof answer === "string") {
      if (counts[answer] !== undefined) {
        counts[answer] += 1;
      }
    }
  });

  const totalAnswers = Object.values(counts).reduce(
    (total, count) => total + count,
    0,
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
          Multiple Choice
        </p>

        <h3 className="mt-1 font-semibold text-slate-900">
          {question.label}
        </h3>
      </div>

      <div className="mt-5 space-y-4">
        {options.map((option) => {
          const count = counts[option] ?? 0;

          const percentage =
            totalAnswers > 0
              ? Math.round(
                  (count / totalAnswers) * 100,
                )
              : 0;

          return (
            <div key={option}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  {option}
                </span>

                <span className="text-slate-500">
                  {count} ({percentage}%)
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all"
                  style={{
                    width: `${percentage}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-slate-400">
        {totalAnswers} response
        {totalAnswers !== 1 ? "s" : ""}
      </p>
    </div>
  );
};

export default MultipleChoiceAnalytics;