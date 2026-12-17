
import React, { useState } from 'react'

const Task_1 = () => {

  const [count, setCount] = useState(0)

  const Increament = () => {
    setCount(count + 1)
  }

  const decreament = () => {
    setCount(count - 1)
  }

  return (
    <>
    <div className='flex flex-col justify-center items-center p-10'>

    <h1 className='text-4xl p-5'> Count:{count}</h1>
    <button className='bg-blue-500  p-2 m-2 rounded-2xl' onClick={Increament}>
          Increment
    </button>

    <button className='bg-red-500 p-2 m-2 rounded-2xl' onClick={decreament}>
          Decrement
    </button>

      </div>
    </>
  )
}

export default Task_1;