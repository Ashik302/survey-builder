import type { QuestionRendererProps } from "../types";


const MultipleChoiceQuestionRenderer = ({
  question,
  value,
  onAnswer,
}: QuestionRendererProps) => {
  const options = question.options ?? [];

  const selectedValue =
    typeof value === "string" ? value : "";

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


      <div className="space-y-3">
        {options.map((option, optionIndex) => (
          <label
            key={optionIndex}
            className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 px-4 py-3 hover:bg-slate-50"
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option}
              checked={selectedValue === option}
              onChange={(event) =>
                onAnswer(
                  question.id,
                  event.target.value,
                )
              }
              className="size-4"
            />

            <span className="text-sm text-slate-700">
              {option}
            </span>
          </label>
        ))}
      </div>

   
    </div>
  );
};

export default MultipleChoiceQuestionRenderer;