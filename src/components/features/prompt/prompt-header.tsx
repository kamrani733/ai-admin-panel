"use client";

import * as React from "react";
import { Plus, Sparkles, BookOpen, Zap } from "lucide-react";
import Button from "@/components/ui/button";
import PromptCreateModal from "./prompt-create-modal";
import useGetAllPrompts from "@/core/hook/prompt/useGetAllPrompt";

export default function PromptHeader() {
  const [createOpen, setCreateOpen] = React.useState(false);
  const { totalPrompts, isLoading } = useGetAllPrompts();

  return (
    <>
      <div className="relative overflow-hidden">
        <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl shadow-blue-500/5 dark:shadow-blue-400/5">
          <div className="px-8 py-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur opacity-75"></div>
                    <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-full">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
                      Admin Prompts
                    </h1>
                    <p className="text-base text-gray-600 dark:text-gray-300 mt-2">
                      Craft, manage, and optimize your AI prompt templates
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full">
                    <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      {isLoading
                        ? "Loading..."
                        : `${totalPrompts || 0} Prompts`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 rounded-full">
                    <Zap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                      AI-Powered
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Plus className="w-5 h-5" />}
                  onClick={() => setCreateOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 px-8 py-3"
                >
                  Create New Prompt
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PromptCreateModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        isEditing={false}
      />
    </>
  );
}
