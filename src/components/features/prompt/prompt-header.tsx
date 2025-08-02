"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import Button from "@/components/ui/button";
import PromptCreateModal from "./prompt-create-modal";

export default function PromptHeader() {
  const [createOpen, setCreateOpen] = React.useState(false);

  return (
    <>
      <div className="flex mb-8 items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Admin Prompts
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and monitor your Prompts
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setCreateOpen(true)}
          >
            Add New Prompt
          </Button>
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
