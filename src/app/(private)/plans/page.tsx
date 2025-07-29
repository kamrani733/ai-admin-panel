import PlansPage from "@/components/features/plan/plans-page";
import Button from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="">
      <div className="flex justify-end m-5">
        <Button>
          <Link href="/plans/create">Add New Plan</Link>
        </Button>
      </div>
      <PlansPage />
    </div>
  );
};

export default page;
