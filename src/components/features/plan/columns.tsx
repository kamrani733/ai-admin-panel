"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Plan } from "@/core/types/plan.type";
import { Tooltip } from "@/components/ui/tooltip";
import { parseISO, format } from "date-fns";
import ColumnAction from "./column-action";
import Link from "next/link";

function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, "MMMM d, yyyy, h:mm a");
  } catch (error) {
    console.log(error);
    return "Invalid Date";
  }
}

export const PlansColumns: ColumnDef<Plan>[] = [
  {
    accessorKey: "title",
    header: () => {
      return <h1 className="">Plan Title</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div>
          <Tooltip
            content={data.description || "No description available"}
            side="top"
            sideOffset={4}
          >
            <span className="cursor-pointer">{data.title}</span>{" "}
          </Tooltip>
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
      return <h1 className="text-gray-500 text-center">{data.duration}</h1>;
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
        <div className="flex justify-center">
          <Tooltip content={`VAT: ${data.vat}%`} side="top" sideOffset={4}>
            <span className="cursor-pointer">${data.price}</span>
          </Tooltip>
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
        <h1 className="text-gray-500 text-center">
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
