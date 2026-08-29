import {
  BarChart3,
  ExternalLink,
  Pencil,
} from "lucide-react";

import { Link } from "react-router-dom";

type Survey = {
  id: string;
  title: string;
  description: string;
  response_count:number;
};

type SurveyCardProps = {
  survey: Survey;
  viewMode: "grid" | "list";
};

const SurveyCard = ({
  survey,
  viewMode,
}: SurveyCardProps) => {
  return (
    <article
      className={`rounded-lg border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-sm ${
        viewMode === "grid"
          ? "flex min-h-44 flex-col justify-between p-5"
          : "flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
      }`}
    >

      <div className="min-w-0">

        <h3 className="truncate font-semibold text-slate-900">
          {survey.title}
        </h3>

        <p
          className={`mt-2 text-sm leading-6 text-slate-500 ${
            viewMode === "grid"
              ? "line-clamp-2"
              : "line-clamp-2 sm:max-w-2xl"
          }`}
        >
          {survey.description}
        </p>

      </div>

      <div
        className={`flex items-center justify-between gap-6 ${
          viewMode === "grid"
            ? "mt-6"
            : "border-t border-slate-100 pt-3 sm:mt-0 sm:border-0 sm:pt-0"
        }`}
      >


        <div className="flex items-center gap-2 text-sm text-slate-500">
          <BarChart3 className="size-4" />

          <span>
            {survey?.response_count ?? 0} View responses
          </span>
        </div>

        <div className="flex items-center gap-2">


          <Link
            to={`/admin/surveys/builder/${survey.id}`}
            className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
            aria-label="Edit survey"
            title="Edit survey"
          >
            <Pencil className="size-4" />
          </Link>


          <Link
            to={`/admin/surveys/${survey.id}/analytics`}
            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 transition hover:text-blue-700"
          >
            View
            <ExternalLink className="size-3.5" />
          </Link>

        </div>

      </div>
    </article>
  );
};

export default SurveyCard;