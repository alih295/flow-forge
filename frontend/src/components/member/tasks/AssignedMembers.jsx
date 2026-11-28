import React from "react";

function AssignedMembers({ data }) {
  return (
    <div>
      <h1 className="text-xl font-semibold  ">Assigned Members</h1>
      <div className="flex mt-2 items-center justify-between gap-4">
        <span className="flex bg-gray-600 rounded-full shrink-0 w-10 h-10"></span>
        <div className="flex flex-col flex-1">
          <h1 className="text-lg font-semibold capitalize">
            {data.assignedTo.name}
          </h1>
          {data.assignedTo.role}
        </div>
        <span className="flex shrink-0 text-green-600 p-4">You</span>
      </div>
    </div>
  );
}

export default AssignedMembers;
