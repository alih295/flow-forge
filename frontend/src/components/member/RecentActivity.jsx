import React from "react";

function RecentActivity({ data }) {
  console.log(data)
  return (
    <div className="w-full mt-10">
      <h1 className="text-xl font-bold mb-4 text-text">Recent Activity</h1>
      {data.length <= 0 ? (
        <div className="w-full flex items-center justify-center text-muted">
          {" "}
          you don't have any Recent Activity yet{" "}
        </div>
      ) : (
        data.map((item, idx) => {
          return (
            <div key={idx}
              className="w-full  px-4 py-2
         relative border-l border-red-500 "
            >
              <span className="w-4   h-4 absolute top-4 -left-2 rounded-full bg-emerald-500"></span>
              <h5 className="text-lg font-medium">{item.action}</h5>
            </div>
          );
        })
      )}
    </div>
  );
}

export default RecentActivity;
