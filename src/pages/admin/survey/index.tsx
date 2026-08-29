import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { useMySurveysQuery } from "@/features/survey/survey-hooks";

import SurveyList from "./components/survey-list";

const AdminSurvey = () => {
  const {
    data,
    isLoading,
    isError,
  } = useMySurveysQuery();

  const surveys = data?.data ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-2 px-4 py-2">
          <p className="text-lg text-slate-500">
            Total Surveys:
          </p>

          <p className="text-lg font-semibold text-slate-900">
            {surveys.length}
          </p>
        </div>

        <Button className="flex w-fit rounded-sm bg-blue-600 text-white">
          <Link
            to="/admin/surveys/builder"
            className="flex items-center gap-2 px-2 py-2 text-sm font-medium"
          >
            <Plus className="size-4" />
            Create Survey
          </Link>
        </Button>
      </div>

      {isLoading && (
        <div>Loading surveys...</div>
      )}

      {isError && (
        <div className="text-red-500">
          Failed to load surveys.
        </div>
      )}

      {!isLoading && !isError && (
        <SurveyList surveys={surveys} />
      )}
    </div>
  );
};

export default AdminSurvey;