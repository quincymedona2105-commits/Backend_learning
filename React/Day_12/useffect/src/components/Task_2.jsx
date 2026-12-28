
import React, { useState, useEffect } from 'react'

const Task_2 = () => {

  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("Count value:", count)
  })

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  )
}

export default Task_2
