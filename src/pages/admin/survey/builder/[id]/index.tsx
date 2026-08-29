import { useFindSurveyQuery } from "@/features/survey/survey-hooks";
import { useParams } from "react-router-dom";
import QuestionForm from "./components/question-form";
import { createClientId } from "@/lib/utils";


const CompleteQuestion = () => {
  const { id } = useParams();

  const {
    data,
    isLoading,
    isError,
  } = useFindSurveyQuery(id!);

  if (isLoading) {
    return <div>Loading survey...</div>;
  }

  if (isError || !data?.data) {
    return <div>Survey not found.</div>;
  }

  const survey = data.data;

  return (
    <div className="mx-auto max-w-4xl space-y-8">

      <div className="rounded-lg  border-slate-200  p-6">
        <h1 className="text-2xl font-semibold text-slate-900">
          {survey.title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          {survey.description}
        </p>
      </div>

      <div className="rounded-lg  border-slate-200  p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Survey Questions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            You cannot update the question once added
          </p>
        </div>

        <QuestionForm
          questions={survey.questions.map((q) => ({
            ...q,
            question: q.label,
            clientId:
              (q as any).clientId ?? createClientId(),
            condition:
              q.condition ?? undefined,
          })) as any}
          surveyId={id!}
        />
      </div>

    </div>
  );
};

export default CompleteQuestion;