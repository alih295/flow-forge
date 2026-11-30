import React, { useState } from "react";
import { User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { createComment } from "../../../services/commentServices";
import toast, { Toaster } from "react-hot-toast";

function TaskComents({ comments, taskData, childRender, setChildRender }) {
  const [comment, setComment] = useState("");

  const handleComment = async () => {
    try {
      const workspaceId = taskData.workspace._id;
      const taskId = taskData._id;
      const data = {
        content: comment,
      };
      const response = await createComment(workspaceId, taskId, data);
      if (response.success) {
        toast.success("comment added successfully");
        setChildRender((prev) => prev + 1);
        setComment("");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  console.log(childRender);

  return (
    <div>
      <h1 className="text-xl font-bold  capitalize">comments & discussion</h1>
      <Toaster></Toaster>

      {comments.map((item, idx) => {
        return (
          <div key={idx} className="w-full mt-5">
            <div className="w-full flex items-center justify-between gap-4">
              <span className="w-10 h-10 text-white flex items-center justify-center relative overflow-hidden bg-gray-600 rounded-xl ">
                <User size={18} />{" "}
                <img
                  className="w-full absolute   h-full object-cover object-center"
                  src={item.user.profile.profilePic}
                  alt=""
                />{" "}
              </span>{" "}
              <div className="flex flex-col flex-1">
                <p className="text-muted ">
                  {item?.user?.name}{" "}
                  {formatDistanceToNow(new Date(item.createdAt), {
                    addSuffix: true,
                  })}
                </p>
                <h1 className="text-lg font-semibold">{item.content}</h1>
              </div>
            </div>
          </div>
        );
      })}

      <div className="w-full mt-4 ">
        <input
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
          }}
          className="w-full border-b  outline-none  p-2 "
          type="text"
          placeholder="Write a comment..."
        />
        <button
          onClick={handleComment}
          className="mt-4 bg-dark text-white px-3 cursor-pointer py-1 rounded-full font-medium
            "
        >
          Send Comment
        </button>
      </div>
    </div>
  );
}

export default TaskComents;
