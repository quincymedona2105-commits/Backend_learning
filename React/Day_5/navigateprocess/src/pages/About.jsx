import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

    const navigate = useNavigate()

    const handleClick = () => {
        navigate('/contact')
    }

    const handleBack = () => {
        navigate(-1)
    }

    return (<>
        <div className='bg-yellow-500 flex flex-col items-center justify-center h-screen gap-5'>
            <h1 className='text-white text-3xl'>About Page</h1>

            <button onClick={handleClick} className='bg-white w-50 p-3 rounded-2xl'>
                Next Page
            </button>

            <button onClick={handleBack} className='bg-blue-500 text-white w-50 p-3 rounded-2xl'>
                Back Page
            </button>
        </div>
    </>)
}

export default About