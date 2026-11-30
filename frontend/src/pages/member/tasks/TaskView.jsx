import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchTaskById } from "../../../services/TaskServices";
import TaskInfromation from "../../../components/member/tasks/TaskInfromation";
import AssignedMembers from "../../../components/member/tasks/AssignedMembers";
import TaskComents from "../../../components/member/tasks/TaskComents";
import TaskAction from "../../../components/member/tasks/TaskAction";
import Loader from "../../../components/Loader";

function TaskView() {
  const { id } = useParams();
  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [taskComment, setTaskComment] = useState([]);
  const [childRender, setChildRender] = useState(0);
  useEffect(() => {
    const getTaskById = async () => {
      try {
        setLoading(true);
        const response = await fetchTaskById(id);
        console.log(response);
        setTaskData(response.task);
        setTaskComment(response.comment);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    getTaskById();
  }, [id , childRender]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <section
          className="w-full flex flex-col gap-10
     p-6 min-h-screen bg-bg-soft "
        >
          <header className="w-full ">
            <h1 className="text-xl font-bold text-text">{taskData?.title}</h1>
            <p className="text-sm text-muted my-2">{taskData?.description}</p>
            <div className="flex capitalize gap-5">
              <span className="px-2 bg-red-600/10 text-red-600 font-medium rounded-full ">
                {taskData.priority} Priority
              </span>{" "}
              <span>development</span>
            </div>
          </header>

          <TaskInfromation data={taskData} />
          <AssignedMembers data={taskData} />
          <TaskComents
            comments={taskComment}
            setChildRender={setChildRender}
            childRender={childRender}
            taskData={taskData}
          />
          <TaskAction taskData={taskData}></TaskAction>
        </section>
      )}
    </>
  );
}

export default TaskView;
