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
    console.log(error);
    return "Invalid Date";
  }
}

export const PromptsColumns: ColumnDef<Prompt>[] = [
  {
    accessorKey: "title",
    header: () => {
      return <h1 className="">Prompt Title</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div>
          <span>{data.title}</span>{" "}
        </div>
      );
    },
  },
  {
    accessorKey: "duration",
    header: () => {
      return <h1 className="text-center">Duration (days)</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return <h1 className="">{data.duration}</h1>;
    },
  },
  {
    accessorKey: "price",
    header: () => {
      return <h1 className="flex justify-center">Price ($)</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="flex">
          <span className="">${data.price}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: () => {
      return <h1 className="text-center">Creation Date</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <h1 className="text-gray-500">
          {formatDate(data.createdAt)}
        </h1>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];
