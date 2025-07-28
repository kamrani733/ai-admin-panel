import React from "react";
import PlanTable from "./plan-table";

const TripsPage = () => {
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Plan List</h1>
      <PlanTable />
    </div>
  );
};

export default TripsPage;
