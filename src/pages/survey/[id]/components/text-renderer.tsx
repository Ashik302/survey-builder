import type { QuestionRendererProps } from "../types";


const TextQuestionRenderer = ({
  question,
  value,
  onAnswer,
}: QuestionRendererProps) => {
  return (
    <div
      className={`space-y-3 rounded-lg border bg-white p-5 ${
  
           "border-slate-200"
      }`}
    >
      <label className="font-medium text-slate-900">
        {question.label}

        {question.required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <input
        value={typeof value === "string" ? value : ""}
        onChange={(event) =>
          onAnswer(
            question.id,
            event.target.value,
          )
        }
        className="w-full rounded-md border px-3 py-2"
        placeholder="Your answer"
      />
    
    </div>
  );
};

export default TextQuestionRenderer;