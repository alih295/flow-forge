import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchTaskById } from "../../../services/TaskServices";

function TaskView() {
  const { id } = useParams();

  useEffect(() => {
    const getTaskById = async () => {
      try {
        const response = await fetchTaskById(id);
        console.log(response);
      } catch (err) {
        console.error(err.message);
      }
    };

    getTaskById()
  }, []);

  console.log(id);
  return <div>TaskView</div>;
}

export default TaskView;
