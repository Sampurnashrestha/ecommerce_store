import React from 'react'

const Forgot = ({setReset}) => {
  return (
    <>
    <div className=' fixed inset-0  bg-amber-50 backdrop:blur-md  rounded-2xl py-10 '>

    <button 
    onClick={()=>setReset(false)}
    className='absolute top-4 right-4 text-gray-400 font-bold text-xl hover:text-red-400  hover:scale-101 transition-all duration-300 '
    >X</button>
        <div className='flex-1 flex flex-col   items-center space-y-4 py-5'>
            

    <h1 className='text-4xl font-bold text-amber-300 mb-7'>Reset Password</h1>
            <input
          type="email"
          placeholder="Email"
          className=" w-75 py-2 text-center border border-amber-200  bg-white/70 text-gray-500 rounded-4xl  focus:outline-none focus:ring-2 focus:ring-amber-300 focus-visible:outline-none appearance-none  "
          required
        />

        <input
          type="password"
          placeholder="Password"
          className=" w-75 py-2 text-center border border-amber-200  bg-white/70 text-gray-500 rounded-4xl  focus:outline-none focus:ring-2 focus:ring-amber-300 focus-visible:outline-none appearance-none  "
          required
        />
         <button
         onClick={()=> setReset(false)}
         className="w-75 py-3 bg-amber-300 rounded-4xl text-md  text-white font-semibold hover:scale-103 hover:bg-amber-400 transition-all duration-300">
          Reset
        </button>
        </div>


    </div>
    </>
  )
}

export default Forgot