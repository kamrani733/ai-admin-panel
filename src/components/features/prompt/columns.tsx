"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Prompt } from "@/core/types/prompt.type";
import { parseISO, format } from "date-fns";
import { Calendar, Hash, FileText, Settings, Eye, EyeOff } from "lucide-react";
import ColumnAction from "./column-action";

function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, "MMM d, yyyy");
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Invalid Date";
  }
}

function formatDateFull(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, "MMMM d, yyyy, h:mm a");
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Invalid Date";
  }
}

export const PromptsColumns: ColumnDef<Prompt>[] = [
  {
    accessorKey: "title",
    header: () => (
      <div className="flex items-center gap-2 text-left font-semibold text-gray-700 dark:text-gray-300">
        <FileText className="w-4 h-4" />
        Prompt Title
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="space-y-1">
          <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {data.title}
          </div>
          {data.description && (
            <div className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 max-w-xs">
              {data.description}
            </div>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "parameters",
    header: () => (
      <div className="flex items-center gap-2 text-left font-semibold text-gray-700 dark:text-gray-300">
        <Settings className="w-4 h-4" />
        Parameters
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      
      if (!data.parameters || data.parameters.length === 0) {
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
            No parameters
          </span>
        );
      }

      const requiredCount = data.parameters.filter(p => p.required).length;
      const optionalCount = data.parameters.length - requiredCount;

      return (
        <div className="flex flex-wrap gap-1">
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
            <Hash className="w-3 h-3" />
            {data.parameters.length} total
          </span>
          {requiredCount > 0 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300">
              {requiredCount} required
            </span>
          )}
          {optionalCount > 0 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
              {optionalCount} optional
            </span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: () => (
      <div className="flex items-center gap-2 text-left font-semibold text-gray-700 dark:text-gray-300">
        <Calendar className="w-4 h-4" />
        Created
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="space-y-1">
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {formatDate(data.createdAt)}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400" title={formatDateFull(data.createdAt)}>
            {formatDateFull(data.createdAt)}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "visible",
    header: () => (
      <div className="flex items-center gap-2 text-left font-semibold text-gray-700 dark:text-gray-300">
        <Eye className="w-4 h-4" />
        Visibility
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="flex items-center gap-2">
          {data.visible ? (
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <Eye className="w-4 h-4" />
              <span className="text-sm font-medium">Visible</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
              <EyeOff className="w-4 h-4" />
              <span className="text-sm font-medium">Hidden</span>
            </div>
          )}
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => <div className="text-left font-semibold text-gray-700 dark:text-gray-300">Actions</div>,
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];