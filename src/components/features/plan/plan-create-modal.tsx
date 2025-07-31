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
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Loader2,
  Plus,
  Trash2,
  DollarSign,
  Clock,
  MessageSquare,
  Percent,
  Save,
} from "lucide-react";
import { Plan } from "@/core/types/plan.type";
import { useCreatePlan } from "@/core/hook/plan/useCreatePlan";
import { useEditPlan } from "@/core/hook/plan/useEditPlan";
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

const formSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  features: z
    .array(z.string().min(1, { message: "Feature cannot be empty" }))
    .min(1, { message: "At least one feature is required" }),
  duration: z.coerce
    .number()
    .min(1, { message: "Duration must be at least 1" }),
  price: z.coerce.number().min(0, { message: "Price must be 0 or greater" }),
  chatLimit: z.coerce
    .number()
    .min(1, { message: "Chat limit must be at least 1" }),
  vat: z.coerce
    .number()
    .min(0, { message: "VAT must be between 0 and 100" })
    .max(100, { message: "VAT must be between 0 and 100" }),
});

type FormData = z.infer<typeof formSchema>;

interface PlanCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEditing?: boolean;
  initialData?: Plan;
}

export default function PlanCreateModal({
  isOpen,
  onClose,
  isEditing = false,
  initialData,
}: PlanCreateModalProps) {
  const router = useRouter();
  const { mutate: createPlan, isPending: isCreating } = useCreatePlan();
  const { mutate: editPlan, isPending: isUpdating } = useEditPlan();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      features: initialData?.features?.length ? initialData.features : [""],
      duration: initialData?.duration || 30,
      price: initialData?.price || 0,
      chatLimit: initialData?.chatLimit || 100,
      vat: initialData?.vat || 0,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "features" as FieldArrayPath<FormData>,
  });

  // Reset form when modal opens with new initialData
  React.useEffect(() => {
    if (isOpen) {
      form.reset({
        title: initialData?.title || "",
        description: initialData?.description || "",
        features: initialData?.features?.length ? initialData.features : [""],
        duration: initialData?.duration || 30,
        price: initialData?.price || 0,
        chatLimit: initialData?.chatLimit || 100,
        vat: initialData?.vat || 0,
      });
    }
  }, [isOpen, initialData, form]);

  const handleAddFeature = () => {
    append("");
    console.log("Added new feature field, current fields:", fields.length + 1);
  };

  const onSubmit = async (values: FormData) => {
    try {
      if (isEditing && initialData) {
        await editPlan({
          id: initialData.id,
          data: values,
        });
      } else {
        await createPlan(values);
      }
      form.reset();
      onClose();
      setTimeout(() => {
        router.push("/plans");
      }, 500);
    } catch (error) {
      console.error("Form submission failed:", error);
      form.setError("root", {
        type: "manual",
        message: "Failed to save plan. Please try again.",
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
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEditing ? "Edit Plan" : "Create New Plan"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update your plan details below."
              : "Set up a new subscription plan for your customers."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Display form-level error if any */}
            {form.formState.errors.root && (
              <div className="p-3 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-lg">
                {form.formState.errors.root.message}
              </div>
            )}

            {/* Basic Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Basic Information
              </h3>
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Plan Title
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter a descriptive plan title"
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
                        placeholder="Describe what this plan offers to customers"
                        className="min-h-[100px] bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 resize-none"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Plan Features Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Plan Features
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Add the key features and benefits of this plan
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAddFeature}
                  className="flex items-center gap-2 hover:bg-yellow-100 dark:hover:bg-yellow-900/20"
                  disabled={isPending}
                >
                  <Plus className="h-4 w-4" />
                  Add Feature
                </Button>
              </div>
              <div className="space-y-3">
                {fields.map((field, index) => (
                  <FormField
                    key={field.id}
                    control={form.control}
                    name={`features.${index}`}
                    render={({ field: formField }) => (
                      <FormItem>
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-11 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-400">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <FormControl>
                              <Input
                                placeholder={`Feature ${
                                  index + 1
                                } - What does this plan include?`}
                                {...formField}
                                disabled={isPending}
                                className="h-11 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-yellow-500 dark:focus:border-yellow-400"
                              />
                            </FormControl>
                            <FormMessage />
                          </div>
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
                      </FormItem>
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Pricing & Configuration Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Pricing & Configuration
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                        <DollarSign className="w-4 h-4 mr-2" />
                        Price
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            {...field}
                            disabled={isPending}
                            className="h-11 pl-8 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-green-500 dark:focus:border-green-400"
                          />
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="vat"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                        <Percent className="w-4 h-4 mr-2" />
                        VAT (%)
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="0"
                            {...field}
                            disabled={isPending}
                            className="h-11 pl-8 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-green-500 dark:focus:border-green-400"
                          />
                          <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        Duration (days)
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="number"
                            placeholder="30"
                            {...field}
                            disabled={isPending}
                            className="h-11 pl-8 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-green-500 dark:focus:border-green-400"
                          />
                          <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="chatLimit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Chat Limit
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="number"
                            placeholder="100"
                            {...field}
                            disabled={isPending}
                            className="h-11 pl-8 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:border-green-500 dark:focus:border-green-400"
                          />
                          <MessageSquare className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Submit Section */}
            <div className="flex items-center justify-between">
              <DialogClose>
                <Button
                  type="button"
                  variant="ghost"
                  icon={<ArrowLeft className="h-4 w-4" />}
                  disabled={isPending}
                >
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                disabled={isPending}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-8 py-3 h-auto"
              >
                {isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {!isPending && <Save className="mr-2 h-4 w-4" />}
                {isEditing ? "Update Plan" : "Create Plan"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}