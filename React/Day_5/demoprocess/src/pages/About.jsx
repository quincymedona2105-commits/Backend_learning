import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const nextpage = useNavigate();
    const handleClick = () =>{
        nextpage('/Contact')
    }
    const backButton = () => {
        nextpage(-1)
    }
  return (<>
     
     <div>
        <h1>About page</h1>
        <button onClick={handleClick}>Next page</button>
        <button onClick={backButton}>Back page</button>


     </div>



  </>
  )
}

export default About