"use client";

import { ColumnDef } from "@tanstack/react-table";
import { plan } from "@/core/types/plan";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { useDeleteplan } from "@/core/services/hook/plan/useDeletePlan";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { AxiosError } from "axios";

export const planColumns: ColumnDef<plan>[] = [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => {
      const title = row.getValue("title") as string;
      return <div className="font-medium">{title}</div>;
    }
  },
  {
    accessorKey: "text",
    header: "Content",
    cell: ({ row }) => {
      const text = row.getValue("text") as string;
      return <div>{text && text.length > 50 ? text.substring(0, 50) + "..." : text || "—"}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const plan = row.original;
      const [copied, setCopied] = useState(false);
      const router = useRouter();
      const { mutate: deleteplan } = useDeleteplan();

      const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text).then(
          () => {
            setCopied(true);
            toast.success("ID copied to clipboard");
            setTimeout(() => setCopied(false), 2000);
          },
          (err) => {
            console.error('Could not copy text: ', err);
            toast.error("Failed to copy ID");
          }
        );
      };

      const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
      };

      const handleDelete = () => {
        deleteplan(plan.id);
      };

      return (
        <div onClick={handleClick}>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => router.push(`/plan/${plan.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  View
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push(`/plan/edit/${plan.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => copyToClipboard(plan.id)}
                className="flex gap-2 cursor-pointer"
              >
                Copy ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleDelete}
                className="flex gap-2 cursor-pointer text-red-600"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];

export const handleplanRowClick = (plan: plan, router: any) => {
  router.push(`/plan/${plan.id}`);
}; 