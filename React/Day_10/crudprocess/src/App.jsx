
import React, { useState } from 'react'

const App = () => {

const [userData,setUserData] = useState({userName:"",userEmail:"",userAge:""})
const [arr,setArr] = useState([])

const handleChange = (e) => {
  setUserData({...userData,[e.target.name]:e.target.value})
}

const handleClick = (e) => {
  e.preventDefault()

const obj = {id:Date.now(),userName:userData.userName,userEmail:userData.userEmail,userAge:userData.userAge}
  setArr((prev)=>[...prev,obj])
  setUserData({userName:"",userEmail:"",userAge:""})
  alert("Form filled Successfully...")
}

return (<>
<form onSubmit={handleClick}>

  <input type="text" name="userName" value={userData.userName} onChange={handleChange} placeholder="Enter Name"/>
  <input type="email" name="userEmail" value={userData.userEmail} onChange={handleChange} placeholder="Enter Email"/>
  <input type="number" name="userAge" value={userData.userAge} onChange={handleChange} placeholder="Enter Age"/>
  <button type="submit">Add Task</button>

</form>

  {arr.map((e)=>(
    <div key={e.id}>
    <h2>{e.userName}</h2>
    <p>{e.userEmail}</p>
    <p>{e.userAge}</p>
</div>
))}

</>)
}

export default App
