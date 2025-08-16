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
import { useDeletePlan } from "@/core/hook/plan/useDeletePlan";
import { Plan } from "@/core/types/plan.type";
import { Row } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import PlanDetailsModal from "./plan-details-modal";
import PlanCreateModal from "./plan-create-modal";

const ColumnAction = ({ row }: { row: Row<Plan> }) => {
  const data = row.original;
  const [open, setOpen] = React.useState(false);
  const [openDrop, setOpenDrop] = React.useState(false);
  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const { isPending, mutate: DeletePlan } = useDeletePlan({
    queryKey: "plans",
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

  const deleteHandler = () => {
    DeletePlan(data.id);
    setOpen(false);
    setOpenDrop(false);
  };

  return (
    <div className="flex justify-center">
      <DropdownMenu open={openDrop} onOpenChange={setOpenDrop}>
        <DropdownMenuTrigger className="h-8 w-8 p-0 flex items-center justify-center rounded-full hover:bg-gray-100 focus:bg-gray-100">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-[150px]">
          <DropdownMenuItem
            onSelect={() => navigator.clipboard.writeText(data.id)}
          >
            Copy Plan ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={handleViewDetail}>
            View Detail
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={handleEdit}>
            Edit Plan
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onSelect={handleDeleteClick}>
            Delete Plan
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-600 text-[22px]">
              Delete Plan
            </DialogTitle>
            <DialogDescription className="text-[16px]">
              Are you sure you want to
              <span className="text-red-600 font-extrabold"> delete </span>
              the Plan with
              <span className="font-bold"> {data.id} </span> ID?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <button
              className={`px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-black ${
                isPending ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </button>
            <button
              className={`px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white ${
                isPending ? "opacity-15 cursor-wait" : ""
              }`}
              onClick={deleteHandler}
              disabled={isPending}
            >
              Yes
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {detailsOpen && (
        <PlanDetailsModal
          planId={data.id}
          isOpen={detailsOpen}
          onClose={() => setDetailsOpen(false)}
        />
      )}

      {editOpen && (
        <PlanCreateModal
          isOpen={editOpen}
          onClose={() => setEditOpen(false)}
          isEditing={true}
          initialData={data}  
        />
      )}
    </div>
  );
};

export default ColumnAction;