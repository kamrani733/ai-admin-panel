"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeletePrompt } from "@/core/hook/prompt/useDeletePrompt";
import { Prompt } from "@/core/types/prompt.type";
import { Row } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import PromptDetailsModal from "./prompt-details-modal";
import PromptCreateModal from "./prompt-create-modal";

interface ColumnActionProps {
  row: Row<Prompt>;
}

const ColumnAction = ({ row }: ColumnActionProps) => {
  const router = useRouter();
  const data = row.original;
  const [open, setOpen] = React.useState(false);
  const [openDrop, setOpenDrop] = React.useState(false);
  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const { isPending, mutate: deletePrompt } = useDeletePrompt({
    queryKey: ["Prompts"],
  });

  const handleViewDetail = () => {
    setDetailsOpen(true);
    setOpenDrop(false);
  };

  const handleEdit = () => {
    setEditOpen(true);
    setOpenDrop(false);
  };

  const handleDeleteClick = () => {
    setOpen(true);
    setOpenDrop(false);
  };

  const handleDeleteConfirm = () => {
    deletePrompt(data.id, {
      onSuccess: () => {
        setOpen(false);
        setOpenDrop(false);
      },
    });
  };

  return (
    <div className="flex justify-center">
      <DropdownMenu open={openDrop} onOpenChange={setOpenDrop}>
        <DropdownMenuTrigger>
          <Button
            variant="ghost"
            className="h-8 w-8 p-0 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Open actions menu"
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-[150px]">
          <DropdownMenuItem
            onSelect={() => navigator.clipboard.writeText(data.id)}
            className="text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Copy Prompt ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={handleViewDetail}
            className="text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            View Details
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={handleEdit}
            className="text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Edit Prompt
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={handleDeleteClick}
            className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            Delete Prompt
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-600 text-[22px]">
              Delete Prompt
            </DialogTitle>
            <DialogDescription className="text-[16px]">
              Are you sure you want to
              <span className="text-red-600 font-extrabold"> delete </span>
              the prompt with
              <span className="font-bold"> {data.id} </span> ID?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white"
              onClick={handleDeleteConfirm}
              disabled={isPending}
            >
              Yes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <PromptDetailsModal
        promptId={data.id}
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />

      <PromptCreateModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        isEditing={true}
        initialData={data}
      />
    </div>
  );
};

export default ColumnAction;
