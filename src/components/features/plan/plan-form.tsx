"use client";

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
import { useCreatePlan } from "@/core/hook/plan/useCreatePlan";
import { useEditPlan } from "@/core/hook/plan/useEditPlan";
import { PlanFormData, Plan } from "@/core/types/plan.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, FieldArrayPath } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";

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
    .min(0)
    .max(100, { message: "VAT must be between 0 and 100" }),
});

type FormData = z.infer<typeof formSchema>;

type PlanFormProps = {
  isEditing?: boolean;
  initialData?: Plan;
};

export default function PlanForm({ isEditing, initialData }: PlanFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: createPlan, isPending: isCreating } = useCreatePlan();
  const { mutate: editPlan, isPending: isUpdating } = useEditPlan();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      features: initialData?.features || [""],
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

  const onSubmit = async (values: FormData) => {
    setIsSubmitting(true);

    try {
      if (isEditing && initialData) {
        await editPlan({
          id: initialData.id,
          data: values,
        });
      } else {
        await createPlan(values);
      }

      setTimeout(() => {
        router.push("/plans"); 
      }, 1000);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isPending = isCreating || isUpdating || isSubmitting;

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link href="/plans" className="mr-2">
          <Button variant="ghost">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="font-medium text-lg md:text-xl">
          {isEditing ? "Edit Plan" : "Create Plan"}
        </h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Plan title" {...field} />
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
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Plan description"
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Features Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <FormLabel>Features</FormLabel>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append("")}
                className="flex items-center gap-2"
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
                      <div className="flex items-center gap-2">
                        <FormControl>
                          <Input
                            placeholder={`Feature ${index + 1}`}
                            {...formField}
                          />
                        </FormControl>
                        {fields.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => remove(index)}
                            className="px-2"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration (days)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="30"
                      {...field}
                      onChange={(e) =>
                        field.onChange(Number(e.target.value) || 0)
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      {...field}
                      onChange={(e) =>
                        field.onChange(Number(e.target.value) || 0)
                      }
                    />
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
                  <FormLabel>Chat Limit</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="100"
                      {...field}
                      onChange={(e) =>
                        field.onChange(Number(e.target.value) || 0)
                      }
                    />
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
                  <FormLabel>VAT (%)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0"
                      {...field}
                      onChange={(e) =>
                        field.onChange(Number(e.target.value) || 0)
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isEditing ? "Update Plan" : "Create Plan"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
