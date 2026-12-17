import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {

   const  beck = useNavigate();

   const handleClick = () => {
        beck(-1)
   }
  return (<>
 
 <div>
    <h1>This is contact page</h1>
    <button onClick={handleClick}> back page</button>
 </div>

    
  </>
  )
}

export default Contact