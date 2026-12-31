import React, { useEffect, useState } from 'react'

const Timer = () => {

const [count,setCout] = useState(0)

const [running,setRuning] = useState(false)

useEffect(()=>{
    if(running) return

    const timer = setInterval(() => {
        setCout((p)=>p+1)
    }, 1000);

    return ()=> clearInterval(timer)
},[running])

const handleclick = () => {
    setRuning(!running)
}

const handlereset = () => {
    setCout(0)
    setRuning(false)
}


  return (<>
    <h1>{count}</h1>
    <button onClick={handleclick}>stop me</button>
    <button onClick={handlereset}>reset</button>
  </>
  )
}
export default Timer
