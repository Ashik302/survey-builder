import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

import type { QuestionFormChildProps } from "./question-form";
import { Button } from "@/components/ui/button";

const TextQuestionForm = ({
    index,
    control, onAddCondition,
    onDelete,
}: QuestionFormChildProps) => {
    return (
        <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-5">

            <div className="flex items-center justify-between">
                <h3 className="font-medium">
                    Text Question
                </h3>

                <button
                    type="button"
                    onClick={onDelete}
                    className="text-sm font-medium text-red-500 hover:text-red-600"
                >
                    Delete
                </button>
            </div>


            <FormField
                control={control}
                name={`questions.${index}.question`}
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>
                            Question
                        </FormLabel>

                        <FormControl>
                            <input
                                {...field}
                                value={field.value ?? ""}
                                placeholder="Enter your question"
                                className="w-full rounded-md border px-3 py-2"
                            />
                        </FormControl>

                        <FormMessage />
                    </FormItem>
                )}
            />

            <div className="flex gap-2">
                <FormField
                    control={control}
                    name={`questions.${index}.required`}
                    render={({ field }) => (
                        <FormItem className="flex items-center gap-2 space-y-0">
                            <FormControl>
                                <input
                                    type="checkbox"
                                    checked={field.value ?? false}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    ref={field.ref}
                                />
                            </FormControl>

                            <FormLabel>
                                Required
                            </FormLabel>
                        </FormItem>
                    )}
                />


                <FormField
                    control={control}
                    name={`questions.${index}.position`}
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center gap-3 space-y-0">
                            <FormLabel className="m-0 whitespace-nowrap">
                                Position
                            </FormLabel>

                            <FormControl>
                                <input
                                    type="number"
                                    min={0}
                                    {...field}
                                    value={field.value ?? 0}
                                    onChange={(e) =>
                                        field.onChange(e.target.valueAsNumber)
                                    }
                                    className="h-9 w-16 rounded-md border border-slate-300 px-2 text-sm"
                                />
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button
                    type="button"
                    variant="outline"
                    onClick={onAddCondition}
                >
                    Add Condition
                </Button>            </div>
        </div>
    );
};

export default TextQuestionForm;