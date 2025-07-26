"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCreateplan } from "@/core/services/hook/plan/useCreatePlan";
import { useEditplan } from "@/core/services/hook/plan/useEditPlan";
import { planFormData } from "@/core/types/plan";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";

const formSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  text: z.string().min(1, { message: "Content is required" }),
});

type planFormProps = {
  isEditing?: boolean;
  initialData?: {
    id: string;
    title: string;
    text: string;
  };
};

export default function planForm({ isEditing, initialData }: planFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: createplan, isPending: isCreating } = useCreateplan();
  const { mutate: editplan, isPending: isUpdating } = useEditplan();

  const form = useForm<planFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      text: initialData?.text || "",
    },
  });

  const onSubmit = async (values: planFormData) => {
    setIsSubmitting(true);
    
    try {
      if (initialData) {
        await editplan(
          {
            id: initialData.id,
            data: values,
          }
        );
      } else {
        await createplan(values);
      }
      
      setTimeout(() => {
        router.push("/plan");
      }, 1000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setIsSubmitting(false);
    }
  };

  const isPending = isCreating || isUpdating || isSubmitting;

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link href="/plan" className="mr-2">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        {/* <h1 className="font-medium text-lg md:text-xl">
          {initialData ? "Edit plan" : "Create plan"}
        </h1> */}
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
                  <Input placeholder="plan title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="text"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="plan content"
                    className="min-h-[200px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update plan" : "Create plan"}
          </Button>
        </form>
      </Form>
    </div>
  );
} 