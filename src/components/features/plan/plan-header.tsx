"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Button from "@/components/ui/button";
import PlanCreateModal from "./plan-create-modal";

export default function PlanHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="flex mb-8 items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Admin Plans
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and monitor your Plans
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setIsOpen(true)}
          >
            Add New Plan
          </Button>
        </div>
      </div>
      <PlanCreateModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        isEditing={false}
      />
    </>
  );
}