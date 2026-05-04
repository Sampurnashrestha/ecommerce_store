import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <>
      <div className=" max-w-full h-12 bg-amber-400 hidden md:flex justify-between items-center px-4   ">
        <h1 className="font-bold text-white text-2xl cursor-default">
          Sampurna
        </h1>
        
          <input
            type="text"
            placeholder="Search..."
            className="bg-white text-center rounded-2xl w-65 h-8 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:shadow focus:shadow-amber-50 "
          />
        
        <Link to="/login">
          <button className="text-md font-semibold text-white py-1 pr-3 hover:text-amber-100 hover:scale-103 transition-all duration-300 cursor-pointer">
            Login
          </button>
        </Link>
      </div>
    </>
  );
};

export default Nav;
