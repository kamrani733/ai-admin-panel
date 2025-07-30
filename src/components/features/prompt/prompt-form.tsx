"use client";

import * as React from "react";
import { useForm, useFieldArray, FieldArrayPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Loader2,
  Plus,
  Trash2,
  FileText,
  Type,
} from "lucide-react";
import {
  CreatePromptData,
  Parameter,
  Prompt,
  UpdatePromptData,
} from "@/core/types/prompt.type";
import { useCreatePrompt } from "@/core/hook/prompt/useCreatePrompt";
import { useEditPrompt } from "@/core/hook/prompt/useEditPrompt";
import Button from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Input from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const parameterSchema = z.object({
  name: z.string().min(1, { message: "Parameter name is required" }),
  type: z.coerce.number().min(0, { message: "Parameter type must be a valid number" }),
  description: z.string().min(1, { message: "Parameter description is required" }),
  required: z.boolean(),
});

const formSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  prompt: z.string().min(1, { message: "Prompt content is required" }),
  parameters: z
    .array(parameterSchema)
    .min(1, { message: "At least one parameter is required" }),
  visible: z.boolean(),
});

type FormData = z.infer<typeof formSchema>;

type PromptFormProps = {
  isEditing?: boolean;
  initialData?: Prompt;
};

export default function PromptForm({ isEditing, initialData }: PromptFormProps) {
  const router = useRouter();
  const { mutate: createPrompt, isPending: isCreating } = useCreatePrompt();
  const { mutate: editPrompt, isPending: isUpdating } = useEditPrompt();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      prompt: "", 
      parameters: initialData?.parameters?.length
        ? initialData.parameters
        : [{ name: "", type: 0, description: "", required: true }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "parameters" as FieldArrayPath<FormData>,
  });

  const onSubmit = async (values: FormData) => {
    try {
      if (isEditing && initialData) {
        await editPrompt({
          id: initialData.id,
          data: values as UpdatePromptData,
        });
      } else {
        await createPrompt(values as CreatePromptData);
      }

      setTimeout(() => {
        router.push("/prompts");
      }, 500);
    } catch (error) {
      console.error("Form submission failed:", error);
    }
  };

  const isPending = isCreating || isUpdating;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {isEditing ? "Edit Prompt" : "Create New Prompt"}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {isEditing ? "Update your prompt details" : "Set up a new prompt"}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Information Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="p-6">
              <div className="flex items-center">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Basic Information
                </h2>
              </div>

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium mt-5 text-gray-700 dark:text-gray-300">
                      Prompt Title
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter a descriptive prompt title"
                        {...field}
                        disabled={isPending}
                        className="h-11 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium mt-5 text-gray-700 dark:text-gray-300">
                      Description
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe what this prompt does"
                        className="min-h-[120px] bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 resize-none"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium mt-5 text-gray-700 dark:text-gray-300">
                      Prompt Content
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter the prompt content"
                        className="min-h-[120px] bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 resize-none"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="visible"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium mt-5 text-gray-700 dark:text-gray-300">
                      Visibility
                    </FormLabel>
                    <FormControl>
                      <Select
                        value={field.value ? "true" : "false"}
                        onValueChange={(value) => field.onChange(value === "true")}
                        disabled={isPending}
                      >
                        <SelectTrigger className="h-11 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400">
                          <SelectValue placeholder="Select visibility" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="true">Visible</SelectItem>
                          <SelectItem value="false">Hidden</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Prompt Parameters
                    </h2>
                    <p className="text-sm text-gray-600 mb-5 dark:text-gray-400">
                      Add the parameters for this prompt
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ name: "", type: 0, description: "", required: true })}
                  className="flex items-center gap-2 hover:bg-yellow-100 dark:hover:bg-yellow-900/20"
                  disabled={isPending}
                >
                  <Plus className="h-4 w-4" />
                  Add Parameter
                </Button>
              </div>
            </div>
            <div className="px-6">
              <div className="space-y-4">
                {fields.map((field, index) => (
                  <div key={field.id} className="space-y-4 border-b pb-4">
                    <FormField
                      control={form.control}
                      name={`parameters.${index}.name`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Parameter Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder={`Parameter ${index + 1} name`}
                              {...field}
                              disabled={isPending}
                              className="h-11 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-yellow-500 dark:focus:border-yellow-400"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`parameters.${index}.type`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Parameter Type
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Enter type (e.g., 2 for chart)"
                              {...field}
                              disabled={isPending}
                              className="h-11 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-yellow-500 dark:focus:border-yellow-400"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`parameters.${index}.description`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Parameter Description
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe the parameter"
                              {...field}
                              disabled={isPending}
                              className="min-h-[80px] bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-yellow-500 dark:focus:border-yellow-400 resize-none"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`parameters.${index}.required`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Required
                          </FormLabel>
                          <FormControl>
                            <Select
                              value={field.value ? "true" : "false"}
                              onValueChange={(value) => field.onChange(value === "true")}
                              disabled={isPending}
                            >
                              <SelectTrigger className="h-11 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-yellow-500 dark:focus:border-yellow-400">
                                <SelectValue placeholder="Select requirement" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">Required</SelectItem>
                                <SelectItem value="false">Optional</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => remove(index)}
                        className="h-11 px-3 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                        disabled={isPending}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Ready to {isEditing ? "update" : "create"} your prompt?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {isEditing
                    ? "Your changes will be saved and applied immediately."
                    : "Your new prompt will be available for use."}
                </p>
              </div>
              <Button
                type="submit"
                disabled={isPending}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-8 py-3 h-auto"
              >
                {isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {!isPending && <FileText className="mr-2 h-4 w-4" />}
                {isEditing ? "Update Prompt" : "Create Prompt"}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}