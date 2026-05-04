import React, { useState } from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";

const Loginpage = () => {
  const [tabs, setTabs] = useState("login");
  return (
    <>
      <div className="min-h-screen  flex justify-center items-center">
        <div className="w-94 min-h-[355px]  bg-white/30  backdrop-blur-2xl rounded-2xl ">
          <div className="w-full relative flex justify-between px-20 py-5">
            <button
              onClick={() => setTabs("login")}
              className={` text-md  ${
                tabs === "login"
                  ? " text-amber-300 font-bold"
                  : " font-semibold text-gray-400 hover:text-amber-300 hover:scale-105 hover:font-semibold "
              } transition-all duration-300 `}
            >
              Login
            </button>

            <button
              onClick={() => setTabs("signup")}
              className={` text-md  ${
                tabs === "signup"
                  ? " text-amber-300 font-bold    "
                  : "  text-gray-400 font-semibold hover:text-amber-300 hover:scale-105 hover:font-semibold hover: "
              } transition-all duration-300 `}
            >
              Signup
            </button>

            <div className={`absolute bottom-0 h-1 w-1/2 bg-amber-300 transition-all duration-300 ${
              tabs === "login" ? "left-0" : "left-1/2"
            }`} />
          </div>

          <div className="p-6 flex justify-center items-center">
            {tabs === "login" ? (
              <Login  setTabs={setTabs}/>
            ) : (
              <Signup setTabs={setTabs}/>
            )}

            
          </div>
        </div>
      </div>
    </>
  );
};

export default Loginpage;
