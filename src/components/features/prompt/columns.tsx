"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Prompt } from "@/core/types/prompt.type";
import { parseISO, format } from "date-fns";
import ColumnAction from "./column-action";

function formatDate(dateString: string): string {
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
    header: () => <div className="text-left font-semibold">Prompt Title</div>,
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="text-gray-900 dark:text-gray-100">
          <span>{data.title}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "description",
    header: () => <div className="text-left font-semibold">Description</div>,
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="text-gray-600 dark:text-gray-400">
          {data.description || "No description"}
        </div>
      );
    },
  },
  {
    accessorKey: "parameters",
    header: () => <div className="text-left font-semibold">Parameters</div>,
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="text-gray-600 dark:text-gray-400">
          {data.parameters && data.parameters.length > 0 ? (
            <ul className="list-disc list-inside">
              {data.parameters.map((param, index) => (
                <li key={index}>
                  {param.name} (Type: {param.type}, {param.required ? "Required" : "Optional"})
                </li>
              ))}
            </ul>
          ) : (
            <span>No parameters</span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: () => <div className="text-left font-semibold">Creation Date</div>,
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="text-gray-500 dark:text-gray-400">
          {formatDate(data.createdAt)}
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => <div className="text-left font-semibold">Actions</div>,
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];