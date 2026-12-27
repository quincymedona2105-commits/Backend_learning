
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {

const [userData,setUserData] = useState({userName:"",userEmail:"",userPassword:""})
const navigate = useNavigate()

const handleChange = (e) => {
setUserData({...userData,[e.target.name]:e.target.value})}

const handleSubmit = (e) => {
e.preventDefault()
const data = JSON.parse(localStorage.getItem("users")) || []

const obj = {userName:userData.userName,userEmail:userData.userEmail,userPassword:userData.userPassword}
const update = [...data,obj]
localStorage.setItem("users",JSON.stringify(update))
setUserData({userName:"",userEmail:"",userPassword:""})
alert("Registration Success")
navigate("/login")}

return (<>
<h1>Register Form</h1>
<form onSubmit={handleSubmit}>
    <input type="text" name="userName" value={userData.userName} onChange={handleChange} placeholder="Enter Name"/>
    <input type="email" name="userEmail" value={userData.userEmail} onChange={handleChange} placeholder="Enter Email"/>
    <input type="password" name="userPassword" value={userData.userPassword} onChange={handleChange} placeholder="Enter Password"/>
    <button type="submit">Register</button>
</form>

</>)
}

export default Register
