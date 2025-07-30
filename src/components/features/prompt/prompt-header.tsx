import { Plus } from "lucide-react";
import Button from "@/components/ui/button";
import Link from "next/link";

export default function PromptHeader() {
  return (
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
        <Link href="/Prompts/create">
          <Button
            variant="primary"
            size="sm"
            icon={<Plus className="w-4 h-4" />}
          >
            Add New Prompt
          </Button>
        </Link>
      </div>
    </div>
  );
}
