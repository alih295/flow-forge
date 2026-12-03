import { FolderKanban, LucideThermometerSnowflake } from "lucide-react";
import React from "react";

function WorkspaceOverview() {
  return (
    <div className="w-full ">
      <h1 className="text-lg font-semibold"> Workspace Overview</h1>
      <div className="w-full flex flex-wrap gap-4 items-center  mt-4 justify-between">
        <div className="w-[49%] p-4 flex flex-col gap-4 bg-white rounded-xl border border-border min-h-25">
            <span><FolderKanban size={18} /></span>
            <h1 className="text-xl font-bold text-text">24</h1>
            <p className="text-muted">Total Tasks</p>
        </div>
        <div className="w-[49%] p-4 flex flex-col gap-4 bg-white rounded-xl border border-border min-h-25">
            <span><FolderKanban size={18} /></span>
            <h1 className="text-xl font-bold text-text">24</h1>
            <p className="text-muted">Total Tasks</p>
        </div>
        <div className="w-[49%] p-4 flex flex-col gap-4 bg-white rounded-xl border border-border min-h-25">
            <span><FolderKanban size={18} /></span>
            <h1 className="text-xl font-bold text-text">24</h1>
            <p className="text-muted">Total Tasks</p>
        </div>
        <div className="w-[49%] p-4 flex flex-col gap-4 bg-white rounded-xl border border-border min-h-25">
            <span><FolderKanban size={18} /></span>
            <h1 className="text-xl font-bold text-text">24</h1>
            <p className="text-muted">Total Tasks</p>
        </div>
      </div>
    </div>
  );
}

export default WorkspaceOverview;
