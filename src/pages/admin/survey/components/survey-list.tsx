import { useState } from "react";
import { Grid2X2, List } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import SurveyCard from "./survey-card";

type ViewMode = "grid" | "list";

type Survey = {
  id: string;
  title: string;
  description: string;
  response_count:number;
};

type SurveyListProps = {
  surveys: Survey[];
};

const SurveyList = ({
  surveys,
}: SurveyListProps) => {
  const [viewMode, setViewMode] =
    useState<ViewMode>("grid");

  return (
    <section className="space-y-5">

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Surveys
          </h2>
        </div>

        <div className="flex items-center rounded-md border border-slate-200 bg-white p-1">

          <Button
            type="button"
            variant={
              viewMode === "list"
                ? "secondary"
                : "ghost"
            }
            size="icon"
            onClick={() =>
              setViewMode("list")
            }
            aria-label="List view"
            title="List view"
          >
            <List className="size-4" />
          </Button>

          <Button
            type="button"
            variant={
              viewMode === "grid"
                ? "secondary"
                : "ghost"
            }
            size="icon"
            onClick={() =>
              setViewMode("grid")
            }
            aria-label="Grid view"
            title="Grid view"
          >
            <Grid2X2 className="size-4" />
          </Button>

        </div>
      </div>

      <Separator />

      {surveys.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center text-slate-500">
          No surveys created yet.
        </div>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              : "flex flex-col gap-3"
          }
        >
          {surveys.map((survey) => (
            <SurveyCard
              key={survey.id}
              survey={survey}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}

    </section>
  );
};

export default SurveyList;