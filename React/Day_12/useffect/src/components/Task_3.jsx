
import React, { useState, useEffect } from 'react'

const Task_3 = () => {

  const [count, setCount] = useState(0)

  useEffect(() => {

    const timerId = setInterval(() => {
      setCount((prev) => prev + 1)
    }, 1000)

    return () => {
      clearInterval(timerId)
    }

  }, [])

  return (
    <>
      <h1>{count}</h1>
    </>
  )
}

export default Task_3
