
import React, { useState } from 'react'

const Task_2 = () => {

  const [show, setShow] = useState(false)

  const handleClick = () => {
    setShow(!show)
  }

  return (
    <>
    <div className='flex justify-center items-center p-10'>

    <div className='border-2 border-blue-500 p-8 rounded-xl flex flex-col items-center gap-5'>
    
    <input type={show ? "text" : "password"}placeholder='Enter your password'className='border-2 border-green-500 p-2 rounded-lg outline-none'/>

    <button onClick={handleClick} className='bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-700'>
        {show ? "Hide" : "Show"}
    </button>

        </div>

      </div>
    </>
  )
}

export default Task_2;
