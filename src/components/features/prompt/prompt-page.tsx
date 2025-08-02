import React from "react";
import PromptTable from "./prompt-table";
import PromptHeader from "./prompt-header";

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="space-y-8">
        <PromptHeader />
        <PromptTable />
      </div>
    </div>
  );
};

export default page;
