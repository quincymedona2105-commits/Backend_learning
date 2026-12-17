import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate();
    const handleClick = () =>{
        navigate('/about')

    }
  return (<>

    <div className='bg-gray-950 flex justify-center p-20 items-center h-screen '>
        
            <h1 className='text-white'>This is home page</h1>
        <button className = 'bg-white 'onClick={handleClick}>Next page</button>
        
    </div>



  </>
  )
}

export default Home