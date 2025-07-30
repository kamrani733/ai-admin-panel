"use client";

import Button from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import useGetPrompt from "@/core/hook/prompt/useGetPrompt";
import {
  ArrowLeft,
  Pencil,
  Calendar,
  FileText,Clock
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Parameter, Prompt } from "@/core/types/prompt.type";

interface PromptDetailsProps {
  promptId: string;
}

export default function PromptDetails({ promptId }: PromptDetailsProps) {
  const { prompt, isLoading, isError, error } = useGetPrompt({ promptId });
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Skeleton className="h-10 w-40" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-full max-w-md" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Link href="/prompts" className="mr-2">
            <Button variant="ghost" icon={<ArrowLeft className="h-4 w-4" />}>
              Back
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">Prompt Not Found</h1>
        </div>
        <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg mr-3">
              <FileText className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="font-medium">Error loading prompt</p>
              <p className="text-sm opacity-90">
                {error instanceof Error ? error.message : "Unknown error"}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!prompt) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Link href="/prompts" className="mr-2">
            <Button variant="ghost" icon={<ArrowLeft className="h-4 w-4" />}>
              Back
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">Prompt Not Found</h1>
        </div>
        <div className="p-4 border rounded-lg bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800">
          <div className="flex items-center">
            <div className="p-2 bg-amber-100 dark:bg-amber-900/20 rounded-lg mr-3">
              <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="font-medium">Prompt not found</p>
              <p className="text-sm opacity-90">
                It may have been deleted or is unavailable.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/prompts" className="mr-4">
            <Button variant="ghost" icon={<ArrowLeft className="h-4 w-4" />}>
              Back
            </Button>
          </Link>
        </div>
        <Button
          onClick={() => router.push(`/prompts/edit/${promptId}`)}
          variant="primary"
          size="sm"
          icon={<Pencil className="w-4 h-4" />}
        >
          Edit Prompt
        </Button>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        {prompt.title}
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
        <div className="p-6 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-6">
            <div className="flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              <span>Prompt ID: {prompt.id}</span>
            </div>
            {prompt.createdAt && (
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>
                  Created: {new Date(prompt.createdAt).toLocaleString()}
                </span>
              </div>
            )}
            {prompt.updatedAt && (
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span>
                  Updated: {new Date(prompt.updatedAt).toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 space-y-8">
          <div>
            <div className="flex items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Description
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {prompt.description || "No description available"}
            </p>
          </div>

          <div>
            <div className="flex items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Parameters
              </h3>
            </div>
            <div>
              {prompt.parameters && prompt.parameters.length > 0 ? (
                <ul className="space-y-2">
                  {prompt.parameters.map((param: Parameter, index: number) => (
                    <li
                      key={index}
                      className="flex items-start text-gray-700 dark:text-gray-300"
                    >
                      <span>
                        <strong>{param.name}</strong> (Type: {param.type}, {param.required ? "Required" : "Optional"}): {param.description}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 dark:text-gray-400 italic">
                  No parameters listed
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}