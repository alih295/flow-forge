import { Locate } from "lucide-react";
import React from "react";

function MemberWorkspaceHeader() {
  return (
    <>
    
    <div className="w-full mt-5 flex gap-5 items-center justify-between ">
      <span className="w-15 h-15 flex text-white items-center justify-center rounded-full bg-gray-600 shrink-0">
        <Locate />
      </span>{" "}
      <div className="flex flex-1 items-start flex-col">
        <h1 className="text-xl font-semibold text-text">title</h1>
        <p className="text-muted">workspace created by admin</p>
      </div>
      <span className="flex shrink-0 font-medium">role</span>
    </div> 
    <p className="text-lg font-light text-muted ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, deserunt.</p>
    </>
  );
}

export default MemberWorkspaceHeader;
