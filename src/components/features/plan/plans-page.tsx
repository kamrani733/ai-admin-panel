import React from "react";
import PlanTable from "./plan-table";
import PlanHeader from "./plan-header";

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="space-y-8">
        <PlanHeader />
        <PlanTable />
      </div>
    </div>
  );
};

export default page;
