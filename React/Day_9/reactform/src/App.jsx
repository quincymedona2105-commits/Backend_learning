
import React, { useState } from 'react'
import Task_2 from './pages/Task_2'

const App = () => {

const [users,setUsers] = useState([{id:1,name:"Quincy",age:22},{id:2,name:"Johncena",age:23},{id:3,name:"Shawn",age:21}])

const [editId,setEditId] = useState(null)
const [editedUser,setEditedUser] = useState({})

const handleEdit = (index) => {
setEditId(index)
setEditedUser({...users[index]})
}

const handleChange = (e) => {
setEditedUser({...editedUser,[e.target.name]:e.target.value})
}

const handleSave = () => {
const copy = [...users]
copy[editId] = {...editedUser}
setUsers(copy)
setEditId(null)
setEditedUser({})
}

const handleCancel = () => {
setEditId(null)
setEditedUser({})
}

const handleDelete = (index) => {
setUsers(users.filter((e,i)=>i!==index))
}

return (<>
  <h1>User List</h1>
    {users.map((e,i)=>(
  <div key={e.id}>
    {editId===i?
<div>
  <input type="text" name="name" value={editedUser.name} onChange={handleChange}/>
  <input type="text" name="age" value={editedUser.age} onChange={handleChange}/>
  <button onClick={handleSave}>Save</button>
  <button onClick={handleCancel}>Cancel</button>
</div>:
<div>
  <h2>{e.name}</h2>
  <p>{e.age}</p>
  <button onClick={()=>handleEdit(i)}>Edit</button>
  <button onClick={()=>handleDelete(i)}>Delete</button><hr></hr>
</div>
}
</div>
))}

<Task_2/>
</>)
}

export default App
