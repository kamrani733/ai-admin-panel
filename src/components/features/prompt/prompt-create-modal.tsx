"use client";

import * as React from "react";
import { useForm, useFieldArray, FieldArrayPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, Plus, Trash2, Save } from "lucide-react";
import { Prompt } from "@/core/types/prompt.type";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const parameterSchema = z.object({
  name: z.string().min(1, { message: "Parameter name is required" }),
  type: z.coerce
    .number()
    .min(0, { message: "Parameter type must be a valid number" }),
  description: z
    .string()
    .min(1, { message: "Parameter description is required" }),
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

interface PromptCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEditing?: boolean;
  initialData?: Prompt;
}

export default function PromptCreateModal({
  isOpen,
  onClose,
  isEditing = false,
  initialData,
}: PromptCreateModalProps) {
  const router = useRouter();
  const { mutate: createPrompt, isPending: isCreating } = useCreatePrompt();
  const { mutate: editPrompt, isPending: isUpdating } = useEditPrompt();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      prompt: initialData?.prompt || "",
      parameters: initialData?.parameters?.length
        ? initialData.parameters
        : [{ name: "", type: 0, description: "", required: true }],
      visible: initialData?.visible ?? true,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "parameters" as FieldArrayPath<FormData>,
  });

  React.useEffect(() => {
    if (isOpen) {
      form.reset({
        title: initialData?.title || "",
        description: initialData?.description || "",
        prompt: initialData?.prompt || "",
        parameters: initialData?.parameters?.length
          ? initialData.parameters
          : [{ name: "", type: 0, description: "", required: true }],
        visible: initialData?.visible ?? true,
      });
    }
  }, [isOpen, initialData, form]);

  const handleAddParameter = () => {
    append({ name: "", type: 0, description: "", required: true });
  };

  const onSubmit = async (values: FormData) => {
    try {
      if (isEditing && initialData) {
        await editPrompt({
          id: initialData.id,
          data: values,
        });
      } else {
        await createPrompt(values);
      }
      form.reset();
      onClose();
      setTimeout(() => {
        router.push("/prompts");
      }, 500);
    } catch (error) {
      console.error("Form submission failed:", error);
      form.setError("root", {
        type: "manual",
        message: "Failed to save prompt. Please try again.",
      });
    }
  };

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const isPending = isCreating || isUpdating;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEditing ? "Edit Prompt" : "Create New Prompt"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {form.formState.errors.root && (
              <div className="p-3 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-lg">
                {form.formState.errors.root.message}
              </div>
            )}

            <div className="space-y-4 mt-5">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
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
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Description
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe what this prompt does"
                        className="min-h-[100px] bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 resize-none"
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
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Prompt Content
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter the prompt content"
                        className="min-h-[100px] bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 resize-none"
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
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Visibility
                    </FormLabel>
                    <FormControl>
                      <Select
                        value={field.value ? "true" : "false"}
                        onValueChange={(value) =>
                          field.onChange(value === "true")
                        }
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

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Prompt Parameters
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Add the parameters for this prompt
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAddParameter}
                  className="flex items-center gap-2 hover:bg-yellow-100 dark:hover:bg-yellow-900/20"
                  disabled={isPending}
                >
                  <Plus className="h-4 w-4" />
                  Add Parameter
                </Button>
              </div>

              <div className="space-y-4">
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-800/50 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Parameter {index + 1}
                      </h4>
                      {fields.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => remove(index)}
                          className="border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                          disabled={isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name={`parameters.${index}.name`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium text-gray-700 dark:text-gray-300">
                              Name
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Parameter name"
                                {...field}
                                disabled={isPending}
                                className="h-10 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600"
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
                            <FormLabel className="text-xs font-medium text-gray-700 dark:text-gray-300">
                              Type
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="0"
                                {...field}
                                disabled={isPending}
                                className="h-10 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name={`parameters.${index}.description`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-medium text-gray-700 dark:text-gray-300">
                            Description
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe the parameter"
                              {...field}
                              disabled={isPending}
                              className="min-h-[60px] bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 resize-none"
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
                          <FormLabel className="text-xs font-medium text-gray-700 dark:text-gray-300">
                            Required
                          </FormLabel>
                          <FormControl>
                            <Select
                              value={field.value ? "true" : "false"}
                              onValueChange={(value) =>
                                field.onChange(value === "true")
                              }
                              disabled={isPending}
                            >
                              <SelectTrigger className="h-10 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600">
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
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <Button
                type="submit"
                disabled={isPending}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-8 py-3 h-auto"
              >
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {!isPending && <Save className="mr-2 h-4 w-4" />}
                {isEditing ? "Update Prompt" : "Create Prompt"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
