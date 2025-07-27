"use client";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { useCreateplan } from "@/core/services/hook/plan/useCreatePlan";
import { useEditplan } from "@/core/services/hook/plan/useEditPlan";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
  const [title, setTitle] = useState(initialData?.title || "");
  const [text, setText] = useState(initialData?.text || "");
  const [errors, setErrors] = useState({ title: "", text: "" });

  const { mutate: createplan, isPending: isCreating } = useCreateplan();
  const { mutate: editplan, isPending: isUpdating } = useEditplan();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    const newErrors = { title: "", text: "" };
    if (!title.trim()) newErrors.title = "Title is required";
    if (!text.trim()) newErrors.text = "Content is required";

    setErrors(newErrors);

    if (!newErrors.title && !newErrors.text) {
      setIsSubmitting(true);

      try {
        const values = { title: title.trim(), text: text.trim() };

        if (initialData) {
          await editplan({
            id: initialData.id,
            data: values,
          });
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
    }
  };

  const isPending = isCreating || isUpdating || isSubmitting;

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link href="/plan" className="mr-2">
          <Button>
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <Input
            placeholder="plan title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Content</label>
          <textarea
            placeholder="plan content"
            className="min-h-[200px] w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          {errors.text && (
            <p className="text-red-500 text-sm mt-1">{errors.text}</p>
          )}
        </div>

        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {initialData ? "Update plan" : "Create plan"}
        </Button>
      </form>
    </div>
  );
}
