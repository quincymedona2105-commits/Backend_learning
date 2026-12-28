
import React, { useState, useEffect } from 'react'
import Task_2 from './components/Task_2'
import Task_3 from './components/Task_3'

const App = () => {

  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("Count value:", count)
  }, [count])

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Task_2/>
      <Task_3/>
    </>
  )
}

export default App
