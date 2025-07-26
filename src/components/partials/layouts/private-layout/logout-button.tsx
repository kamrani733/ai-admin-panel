"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import { User, Settings, Headset, LogOut } from "lucide-react";
import { removeItem } from "@/core/utils/storage.service";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const LogoutBT = () => {
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const logOutHandler = () => {
    router.push("login");
    removeItem("token");
  };

  return (
    <>
      <div className="w-full fixed bottom-10 right-[-20] cursor-pointer transition-all  ml-10 items-center gap-2 mt-8 space-y-4">
        <ul className="mb-3">
          <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors w-full">
            <Settings />
            <span className="font-medium text-base text-foreground">
              Setting
            </span>
          </li>
          <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors w-full">
            <Headset />
            <span className="font-medium text-base text-foreground">
              Technical Support
            </span>
          </li>
        </ul>
        <div className="border-t-[1px] border-secondary min-h-16 flex items-center justify-between rounded-2xl pe-4 ps-2 pt-4">
          <div className="flex items-center gap-3">
            <Image
              src="/user.png"
              alt="Admin Image"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span>
              <p className="font-bold text-sm leading-5">Olivia Rhye</p>
              <small className="text-[#475467] font-normal text-sm">Role</small>
            </span>
          <div
            onClick={() => setOpen(true)}
            className="   "
          >
            <LogOut className="size-6" />
          </div>
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-500">Log Out</DialogTitle>
            <DialogDescription>
              Are you Sure That You Want to Logout ?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button
              onClick={logOutHandler}
              className="bg-red-600 hover:bg-red-700"
            >
              Log Out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LogoutBT;
