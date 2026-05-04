import React, { useState } from "react";
import Forgot from "./Forgot";
import { Link } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const Login = ({ setTabs }) => {
  const [reset, setReset] = useState(false);

  const toggleReset = () => setReset(!reset);
  return (
    <>
      <div className="space-y-4 w-full px-6 pt-3 ">
        <input
          type="text"
          placeholder="Username"
          className=" w-full py-2 text-center border border-transparent bg-white text-gray-500 rounded-4xl  focus:outline-none focus:ring-2 focus:ring-amber-300 focus-visible:outline-none appearance-none  "
          required
        />

        <input
          type="password"
          placeholder="Password"
          className=" w-full py-2 text-center border border-transparent bg-white text-gray-500 rounded-4xl  focus:outline-none focus:ring-2 focus:ring-amber-300 focus-visible:outline-none appearance-none  "
          required
        />

        <div>
          <p
            onClick={toggleReset}
            className="text-center text-gray-500 text-md tracking-tight hover:text-amber-500 hover:font-semibold transition-all duration-300 cursor-pointer"
          >
            Forgot password?
          </p>
          <p
            onClick={() => setTabs("signup")}
            className="text-center text-gray-500 text-md tracking-tight hover:text-amber-500 hover:font-semibold transition-all duration-300 cursor-pointer"
          >
            Don't have an account
          </p>
        </div>

        <Link to="/">
          <button className="w-full py-3 bg-amber-300 rounded-4xl text-md  text-white font-semibold hover:scale-103 hover:bg-amber-400 transition-all duration-300">
            Login
          </button>
        </Link>
      </div>
      {reset && <Forgot setReset={setReset} />}
    </>
  );
};

export default Login;
