import React, { useState } from "react";
import { Link } from "react-router-dom";
import TaskStatusModel from "../../TaskStatusModel";

function TaskAction({ taskData }) {
  console.log(taskData);
  const [taskStatus, setTaskStatus] = useState(false);
  return (
    <div>
      <h1 className="text-xl font-bold ">Task Actions</h1>

      <div className="flex mt-4 items-center gap-5">
        <div
          onClick={() => {
            setTaskStatus(true);
          }}
          className="text-green-600 cursor-pointer font-bold "
        >
          Update Status
        </div>{" "}
        <Link className="text-muted hover:text-black" to={"/user/tasks"}>
          Back to Tasks
        </Link>
      </div>
      <TaskStatusModel
        isOpen={taskStatus}
        onClose={() => setTaskStatus(false)}
        taskId={taskData?._id}
        workspaceId={taskData?.workspace._id}
      />
    </div>
  );
}

export default TaskAction;
