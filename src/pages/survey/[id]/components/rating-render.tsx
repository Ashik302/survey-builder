import type { QuestionRendererProps } from "../types";


const RatingQuestionRenderer = ({
  question,
  value,
  onAnswer,
}: QuestionRendererProps) => {
  const options = question.options ?? [];

  const min = Number(options[0] ?? 1);
  const max = Number(options[1] ?? 5);

  const selectedValue =
    typeof value === "string" ? value : "";

  const ratings = Array.from(
    {
      length: Math.max(0, max - min + 1),
    },
    (_, index) => min + index,
  );

  return (
    <div
      className={`space-y-4 rounded-lg border bg-white p-5 ${
          "border-slate-200"
      }`}
    >

      <div>
        <label className="font-medium text-slate-900">
          {question.label}

          {question.required && (
            <span className="ml-1 text-red-500">
              *
            </span>
          )}
        </label>
      </div>


      <div className="flex flex-wrap gap-2">
        {ratings.map((rating) => {
          const ratingValue =
            String(rating);

          const selected =
            selectedValue === ratingValue;

          return (
            <button
              key={rating}
              type="button"
              onClick={() =>
                onAnswer(
                  question.id,
                  ratingValue,
                )
              }
              className={`flex size-10 items-center justify-center rounded-md border text-sm font-medium transition ${
                selected
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50"
              }`}
            >
              {rating}
            </button>
          );
        })}
      </div>


      <div className="flex justify-between text-xs text-slate-400">
        <span>{min}</span>
        <span>{max}</span>
      </div>

 
    </div>
  );
};

export default RatingQuestionRenderer;