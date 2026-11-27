import React from "react";

function TaskInfromation({data}) {
  return (
    <div >
      <h1 className="text-xl font-semibold ">Task Information</h1>
      <div className="w-full capitalize flex mt-5 items-center justify-between">
        <div
          className="w-[49%] h-full flex flex-col
 gap-4 "
        >
          <div className="">
            <p className=" text-muted ">assigned By</p>
            <h4
              className="text-lg font-semibold
          "
            >
              {data?.createdBy?.name}
            </h4>
          </div>
          <div>
            <p className="text-muted ">Created Date</p>
            <h4 className="text-lg font-semibold">Nov 20, 2026</h4>
          </div>
        </div>
        <div className="w-[49%] h-full flex flex-col gap-4 ">
          <div>
            <p className="text-muted">workspace</p>
            <h4 className="text-lg font-semibold">flowforge</h4>
          </div>
          <div>
            <p className="text-muted">Due Date</p>
            <h4 className="text-lg font-semibold">nov 14 2027</h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskInfromation;
