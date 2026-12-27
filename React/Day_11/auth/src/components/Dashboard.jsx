
import React, { useState, useEffect } from 'react'

const Dashboard = () => {
const [user,setUser] = useState({})
useEffect(()=>{
    const data = JSON.parse(localStorage.getItem("users")) || []
    const currentUser = JSON.parse(localStorage.getItem("currentUser"))
const found = data.find((e)=>e.userEmail===currentUser?.userEmail)

setUser(found || {})
},[])

return (<>
    <h1>Dashboard</h1>
    <h2>Welcome {user.userName}</h2>
    <p>Email: {user.userEmail}</p>

</>)
}

export default Dashboard
