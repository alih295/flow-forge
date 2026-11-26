import React, { useState } from "react";
import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../Context/AppContext";
import toast, { Toaster } from "react-hot-toast";
import { logout } from "../services/AuthService";

function Aside({ data }) {
  const location = useLocation();
  const [current, setCurrent] = useState(null);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const logoutHandler = async () => {
    try {
      const response = await logout();
      if (response.succes) {
        toast.success("logout sucessfully");
        navigate("/login");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <aside
      className="min-w-[15%] overflow-x-hidden relative bg-bg font-Montserrat overflow-auto  shadow-[10px_0_15px_-3px_rgba(0,0,0,0.1)] h-full  items-center py-5
     flex flex-col gap-2 justify-between  "
    >
      <div className="w-full  flex items-center flex-col ">
        <Toaster></Toaster>

        <h1 className="text-3xl text-text mb-5 font-bold ">FlowForge</h1>
        {data.map((section, sectionIdx) => {
          const isSectionActive = section.items.some(
            (subItem) => subItem.link === location.pathname,
          );

          return (
            <div key={sectionIdx} className="w-full mb-2">
              <h1
                className={`text-xl font-semibold p-2 uppercase rounded px-2 ${
                  isSectionActive ? "bg-accent text-white" : "text-text"
                }`}
              >
                {section.section}
              </h1>

              <div className="w-full ml-1 ">
                {section.items.map((subItem) => {
                  const isLinkActive = location.pathname === subItem.link;

                  return (
                    <div key={subItem.id} className="w-full mt-2">
                      {/* Active Link Highlight */}
                      <Link
                        to={subItem.link}
                        className={`inline-block w-full text-lg px-4  rounded-lg transition-colors ${
                          isLinkActive
                            ? "font-bold  text-accent "
                            : "text-black hover:bg-gray-100"
                        }`}
                      >
                        {subItem.name}
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {user.role === "admin" ? (
        ""
      ) : (
        <button
          onClick={logoutHandler}
          className="w-[90%]  
           py-2 bg-red-500 text-white font-medium rounded-xl transition-colors duration-300 hover:bg-red-600 cursor-pointer"
        >
          Logout
        </button>
      )}
    </aside>
  );
}

export default Aside;
