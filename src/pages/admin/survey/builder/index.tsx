import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { surveySchema, type SurveyDetailsForm } from "@/schema/admin/survey-schema";
import { useCreateSurveyMutation } from "@/features/survey/survey-hooks";
import { useNavigate } from "react-router-dom";



const SurveyBuilder = () => {
  const createSurvey = useCreateSurveyMutation();
  const nav = useNavigate();
  const form = useForm<SurveyDetailsForm>({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onSubmit = (data: SurveyDetailsForm) => {
    console.log(data);
    createSurvey.mutate(data, {
      onSuccess: (data) => {
        nav(`/admin/surveys/builder/${data?.data.id}`)
      }
    })
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>Create Survey</CardTitle>

          <CardDescription>
            Add the basic details of your survey. You can add
            questions after creating it.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={form.handleSubmit(onSubmit, err => console.log(err))}
            className="space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="title">
                Survey Title
              </Label>

              <Input
                id="title"
                placeholder="Customer Satisfaction Survey"
                {...form.register("title")}
              />

              {form.formState.errors.title && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.title.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                Description
              </Label>

              <Textarea
                id="description"
                placeholder="Tell respondents what this survey is about..."
                rows={5}
                {...form.register("description")}
              />

              {form.formState.errors.description && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.description.message}
                </p>
              )}
            </div>

            <div className="flex justify-end ">
              <Button type="submit" className="border-1 w-fit border-blue-500 rounded-sm text-blue-500">
                Create Survey
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SurveyBuilder;