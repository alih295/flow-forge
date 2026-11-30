import { formatDistanceToNow } from "date-fns";
import { ArrowRight, PersonStanding, User } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

function CommentsCard({data}) {


  return (
    <div key={data._id} className="w-full  border border-border rounded-xl p-4 ">
      <div className="w-full flex  items-center justify-between">
        <h1 className="text-xl font-semibold ">Task:{data?.task?.title}</h1>  <p>{formatDistanceToNow(new Date(data.createdAt) , {addSuffix:true} )}</p>
      </div>
      <div className="w-full flex gap-4 mt-4 items-center justify-start">
        <span className="w-12 bg-gray-600 h-12 items-center justify-center rounded-full flex text-white shrink-0 ">
            <User size={18} />
        </span>
        <div>
            <h1 className="text-lg font-bold">{data?.user?.name}</h1>
            <p className="text-sm text-accent">{data?.workspace?.name} </p>
        </div>
      </div>
      <p className="text-md mt-2 mb-4 ">{data?.content}</p>
      <div className="w-full border-t flex items-center justify-between py-4 border-border">
        <span>12 replies</span> <Link to={`/user/tasks/view/${data.task._id}`} className="flex items-center gap-2 cursor-pointer group ">view task <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={15}/></Link>
      </div>
    </div>
  );
}

export default CommentsCard;
