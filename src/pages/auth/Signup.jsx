import React from "react";

const Signup = ({ setTabs }) => {
  return (
    <>
      <div className="space-y-4 w-full px-6 ">
        <input
          type="text"
          placeholder="Username"
          className=" w-full py-2 text-center border border-transparent bg-white text-gray-500 rounded-4xl  focus:outline-none focus:ring-2 focus:ring-amber-300 focus-visible:outline-none appearance-none  "
          required
        />

        <input
          type="email"
          placeholder="Email"
          className=" w-full py-2 text-center border border-transparent bg-white text-gray-500 rounded-4xl  focus:outline-none focus:ring-2 focus:ring-amber-300 focus-visible:outline-none appearance-none  "
          required
        />

        <input
          type="password"
          placeholder="Password"
          className=" w-full py-2 text-center border border-transparent bg-white text-gray-500 rounded-4xl  focus:outline-none focus:ring-2 focus:ring-amber-300 focus-visible:outline-none appearance-none  "
          required
        />

        <p
          onClick={() => setTabs("login")}
          className="text-center text-gray-500 text-md tracking-tight hover:text-amber-500 hover:font-semibold transition-all duration-300 cursor-pointer"
        >
          Already have account
        </p>

        <button 
        onClick={()=>setTabs("login")}
        className="w-full py-3 bg-amber-300 rounded-4xl text-md  text-white font-semibold hover:scale-103 hover:bg-amber-400 transition-all duration-300">
          Signup
        </button>
      </div>
    </>
  );
};

export default Signup;
