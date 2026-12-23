
import React, { useState } from 'react'

const Task_2 = () => {

const [users,setUsers] = useState([{id:1,name:"Quincy",email:"quincy@gmail.com"},{id:2,name:"Johncena",email:"john@gmail.com"},{id:3,name:"Shawn",email:"shawn@gmail.com"}])

const [editId,setEditId] = useState(null)
const [editData,setEditData] = useState({name:"",email:""})

const handleEdit = (user) => {
setEditId(user.id)
setEditData({name:user.name,email:user.email})
}

const handleChange = (e) => {
setEditData({...editData,[e.target.name]:e.target.value})
}

const handleUpdate = () => {
setUsers(users.map((user)=>user.id===editId?{...user,...editData}:user))
setEditId(null)
setEditData({name:"",email:""})
}

const handleDelete = (id) => {
setUsers(users.filter((user)=>user.id!==id))
}

return (<>
<h1>User List</h1>

{users.map((user)=>(
<div key={user.id}>
{editId===user.id&&
<div>
<input type="text" name="name" value={editData.name} onChange={handleChange} placeholder="Enter name"/>
<input type="email" name="email" value={editData.email} onChange={handleChange} placeholder="Enter email"/>
<button onClick={handleUpdate}>Save</button>
<button onClick={()=>setEditId(null)}>Cancel</button>
</div>
}

{editId!==user.id&&
<div>
<h2>{user.name}</h2>
<p>{user.email}</p>
<button onClick={()=>handleEdit(user)}>Edit</button>
<button onClick={()=>handleDelete(user.id)}>Delete</button>
</div>
}
</div>
))}
</>)
}

export default Task_2
