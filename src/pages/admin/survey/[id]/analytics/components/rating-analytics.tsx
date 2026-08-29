import type {
  AnalyticsQuestion,
  AnalyticsResponse,
} from "@/pages/survey/[id]/types";

interface RatingAnalyticsProps {
  question: AnalyticsQuestion;
  responses: AnalyticsResponse[];
}

const RatingAnalytics = ({
  question,
  responses,
}: RatingAnalyticsProps) => {
  const ratings = responses
    .flatMap((response) => response.response)
    .filter(
      (answer) =>
        answer.questionId === question.id,
    )
    .map((answer) => {
      if (typeof answer.answer === "number") {
        return answer.answer;
      }

      if (typeof answer.answer === "string") {
        const value = Number(answer.answer);

        return Number.isNaN(value)
          ? null
          : value;
      }

      return null;
    })
    .filter(
      (value): value is number =>
        value !== null,
    );

  const average =
    ratings.length > 0
      ? ratings.reduce(
          (sum, rating) => sum + rating,
          0,
        ) / ratings.length
      : 0;

  const min = Number(
    question.options?.[0] ?? 1,
  );

  const max = Number(
    question.options?.[1] ?? 5,
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
          Rating
        </p>

        <h3 className="mt-1 font-semibold text-slate-900">
          {question.label}
        </h3>
      </div>

      <div className="mt-6 flex items-end gap-3">
        <span className="text-4xl font-bold text-slate-900">
          {ratings.length > 0
            ? average.toFixed(1)
            : "—"}
        </span>

        <span className="mb-1 text-sm text-slate-400">
          / {max}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-xs text-slate-400">
          <span>{min}</span>
          <span>{max}</span>
        </div>

        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-500"
            style={{
              width:
                ratings.length > 0
                  ? `${Math.min(
                      Math.max(
                        ((average - min) /
                          (max - min)) *
                          100,
                        0,
                      ),
                      100,
                    )}%`
                  : "0%",
            }}
          />
        </div>
      </div>

      <p className="mt-5 text-xs text-slate-400">
        Based on {ratings.length} rating
        {ratings.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
};

export default RatingAnalytics;