import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

import type { QuestionFormChildProps } from "./question-form";
import { Button } from "@/components/ui/button";

const RatingQuestionForm = ({
    index,
    control,onAddCondition,
    onDelete,
}: QuestionFormChildProps) => {
    return (
        <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-5">

            <div className="flex items-center justify-between">
                <h3 className="font-medium">
                    Rating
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
                                placeholder="How satisfied are you?"
                                className="w-full rounded-md border px-3 py-2"
                            />
                        </FormControl>

                        <FormMessage />
                    </FormItem>
                )}
            />


            <div className="grid grid-cols-2 gap-4">

                <FormField
                    control={control}
                    name={`questions.${index}.options.0`}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                Minimum
                            </FormLabel>

                            <FormControl>
                                <input
                                    type="number"
                                    value={field.value ?? ""}
                                    onChange={(event) =>
                                        field.onChange(
                                            event.target.value,
                                        )
                                    }
                                    className="w-full rounded-md border px-3 py-2"
                                />
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />


                <FormField
                    control={control}
                    name={`questions.${index}.options.1`}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                Maximum
                            </FormLabel>

                            <FormControl>
                                <input
                                    type="number"
                                    value={field.value ?? ""}
                                    onChange={(event) =>
                                        field.onChange(
                                            event.target.value,
                                        )
                                    }
                                    className="w-full rounded-md border px-3 py-2"
                                />
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <div className="flex gal-2">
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
                <Button className="border border-blue-500 rounded-sm text-blue-500" onClick={onAddCondition}>Add Condition</Button>

            </div>
        </div>
    );
};

export default RatingQuestionForm;