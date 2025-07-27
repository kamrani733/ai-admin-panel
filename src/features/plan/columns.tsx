"use client";

import { ColumnDef } from "@tanstack/react-table";
import { plan } from "@/core/types/plan";
import Button from "@/components/ui/button";
import { useDeleteplan } from "@/core/services/hook/plan/useDeletePlan";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const planColumns: ColumnDef<plan>[] = [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => {
      const title = row.getValue("title") as string;
      return <div className="font-medium">{title}</div>;
    },
  },
  {
    accessorKey: "text",
    header: "Content",
    cell: ({ row }) => {
      const text = row.getValue("text") as string;
      return (
        <div>
          {text && text.length > 50
            ? text.substring(0, 50) + "..."
            : text || "—"}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const plan = row.original;
      const router = useRouter();
      const { mutate: deleteplan } = useDeleteplan();

      const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text).then(
          () => {
            toast.success("ID copied to clipboard");
          },
          (err) => {
            console.error("Could not copy text: ", err);
            toast.error("Failed to copy ID");
          }
        );
      };

      const handleDelete = () => {
        if (confirm("Are you sure you want to delete this plan?")) {
          deleteplan(plan.id);
        }
      };

      return (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/plan/${plan.id}`)}
          >
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/plan/edit/${plan.id}`)}
          >
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(plan.id)}
          >
            Copy ID
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            className="text-red-600 hover:text-red-700"
          >
            Delete
          </Button>
        </div>
      );
    },
  },
];

export const handleplanRowClick = (plan: plan, router: any) => {
  router.push(`/plan/${plan.id}`);
};
