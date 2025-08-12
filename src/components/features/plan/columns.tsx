"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Plan } from "@/core/types/plan.type";
import { parseISO, format } from "date-fns";
import { Calendar, Clock, DollarSign, Crown, Tag } from "lucide-react";
import ColumnAction from "./column-action";

function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, "MMM d, yyyy");
  } catch (error) {
    console.log(error);
    return "Invalid Date";
  }
}

function formatDateFull(dateString: string): string {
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
    header: () => (
      <div className="flex items-center gap-2 text-left font-semibold text-gray-700 dark:text-gray-300">
        <Crown className="w-4 h-4" />
        Plan Title
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="space-y-1">
          <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
            {data.title}
          </div>
          <div className="flex items-center gap-1">
            <Tag className="w-3 h-3 text-green-500" />
            <span className="text-xs text-green-600 dark:text-green-400 font-medium">
              Subscription Plan
            </span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "duration",
    header: () => (
      <div className="flex items-center gap-2 text-left font-semibold text-gray-700 dark:text-gray-300">
        <Clock className="w-4 h-4" />
        Duration
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      const duration = data.duration;

      let badgeColor =
        "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300";
      let durationText = `${duration} days`;

      if (duration >= 365) {
        badgeColor =
          "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300";
        durationText = `${Math.floor(duration / 365)} year${
          Math.floor(duration / 365) > 1 ? "s" : ""
        }`;
      } else if (duration >= 30) {
        badgeColor =
          "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300";
        durationText = `${Math.floor(duration / 30)} month${
          Math.floor(duration / 30) > 1 ? "s" : ""
        }`;
      } else if (duration === 7) {
        badgeColor =
          "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300";
        durationText = "1 week";
      }

      return (
        <span
          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${badgeColor}`}
        >
          <Clock className="w-3 h-3" />
          {durationText}
        </span>
      );
    },
  },
  {
    accessorKey: "price",
    header: () => (
      <div className="flex items-center gap-2 text-left font-semibold text-gray-700 dark:text-gray-300">
        <DollarSign className="w-4 h-4" />
        Price
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      const price = Number(data.price);

      let priceColor = "text-gray-900 dark:text-gray-100";
      let bgColor = "bg-gray-50 dark:bg-gray-700";

      if (price === 0) {
        priceColor = "text-green-700 dark:text-green-300";
        bgColor = "bg-green-50 dark:bg-green-900/20";
      } else if (price < 10) {
        priceColor = "text-blue-700 dark:text-blue-300";
        bgColor = "bg-blue-50 dark:bg-blue-900/20";
      } else if (price >= 100) {
        priceColor = "text-purple-700 dark:text-purple-300";
        bgColor = "bg-purple-50 dark:bg-purple-900/20";
      } else {
        priceColor = "text-emerald-700 dark:text-emerald-300";
        bgColor = "bg-emerald-50 dark:bg-emerald-900/20";
      }

      return (
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${priceColor} ${bgColor}`}
          >
            <DollarSign className="w-3 h-3" />
            {price === 0 ? "Free" : `$${price.toFixed(2)}`}
          </span>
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
          <div
            className="text-xs text-gray-500 dark:text-gray-400"
            title={formatDateFull(data.createdAt)}
          >
            {formatDateFull(data.createdAt)}
          </div>
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => (
      <div className="text-left font-semibold text-gray-700 dark:text-gray-300">
        Actions
      </div>
    ),
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];
