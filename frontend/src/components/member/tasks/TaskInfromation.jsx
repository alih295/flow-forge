import { format, formatDistanceToNow } from "date-fns";
import React from "react";

function TaskInfromation({ data }) {
  return (
    <div>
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
            <h4 className="text-lg font-semibold">
              {data.createdAt
                ? format(new Date(data.createdAt), "dd MM yyyy")
                : ""}
            </h4>
          </div>
        </div>
        <div className="w-[49%] h-full flex flex-col gap-4 ">
          <div>
            <p className="text-muted">workspace</p>
            <h4 className="text-lg font-semibold">{data?.workspace?.name}</h4>
          </div>
          <div>
            <p className="text-muted">Due Date</p>
            <h4 className="text-lg font-semibold">
              {formatDistanceToNow(new Date(data.dueDate), { addSuffix: true })}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskInfromation;
