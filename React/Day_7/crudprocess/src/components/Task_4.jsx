
import React, { useState } from 'react'

const Task_4 = () => {

    const [user, setUser] = useState({
        name: "Bala",
        age: 22,
        city: "Chennai"
    })

    
    const adding = () => {
        setUser({ ...user, email: "bala@gmail.com" })
    }

    const updateName = () => {
        setUser({ ...user, name: "Kumar" })
    }


    const updateAge = () => {
        setUser({ ...user, age: 25 })
    }
    
    const deleteCity = () => {
        const { city, ...rest } = user

        setUser(rest)
    }

    
    const updateMultiple = () => {
        setUser({
            ...user,
            name: "Arun",
            age: 30,
            city: "Bangalore",
            email:"arun@gmail.com"
        })
    }

    return (
        <>
            <div>
                <h1>User Profile</h1>

                <h2>Name: {user.name}</h2>
                <h2>Age: {user.age}</h2>
                <h2>City: {user.city}</h2>
                <h2>Email: {user.email}</h2>

                <button onClick={adding}>Add Email</button>

                <button onClick={updateName}>Update Name</button>

                <button onClick={updateAge}>Update Age</button>

                <button onClick={deleteCity}>Delete City</button>

                <button onClick={updateMultiple}>
                    Update Multiple
                </button>

                <hr />
            </div>
        </>
    )
}

export default Task_4
