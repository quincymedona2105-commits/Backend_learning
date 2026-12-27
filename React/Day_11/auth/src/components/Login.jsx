
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

const [userData,setUserData] = useState({userEmail:"",userPassword:""})
const [error,setError] = useState("")
const navigate = useNavigate()
const handleChange = (e) => {
    setUserData({...userData,[e.target.name]:e.target.value})}
const handleSubmit = (e) => {
    e.preventDefault()
const data = JSON.parse(localStorage.getItem("users")) || []
const found = data.find((item)=>item.userEmail===userData.userEmail && item.userPassword===userData.userPassword)

if(found){
    localStorage.setItem("currentUser",JSON.stringify(found))
    navigate("/dashboard")
}
else{
    setError("Invalid Email or Password")}
}

return (<>
<h1>Login Form</h1>
<form onSubmit={handleSubmit}>
    <input type="email" name="userEmail" value={userData.userEmail} onChange={handleChange} placeholder="Enter Email"/>
    <input type="password" name="userPassword" value={userData.userPassword} onChange={handleChange} placeholder="Enter Password"/>
    <button type="submit">Login</button>
</form>

<p>{error}</p>

</>)
}

export default Login
