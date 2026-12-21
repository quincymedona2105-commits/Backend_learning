
import React, { useState } from 'react'

const App = () => {

  const [fruits, setFruits] = useState("")
  const [show, setShow] = useState([])
  const [edit, setEdit] = useState(null)

  const handleChange = (e) => {
    setFruits(e.target.value)
  }

  const handleClick = () => {
    setShow(edit === null? [...show, fruits]: show.map((e, i) => i === edit ? fruits : e))

    setFruits("")
    setEdit(null)
  }

  const deleting = (id) => {
    setShow(show.filter((e, i) => i!== id))
  }

  const handleEdit = (e, i) => {
    setFruits(e)
    setEdit(i)
  }

return (<>
    <input type="text" onChange={handleChange} value={fruits} placeholder="Enter fruit"/>

    <button onClick={handleClick}>{edit === null ? "Add" : "Update"}</button>

    <h2>Name of the Fruits:</h2>

    <ul>
      {show.map((e, i) => (
        <li key={i}>{e}
      <button onClick={() => handleEdit(e, i)}>Edit</button>
      <button onClick={() => deleting(i)}>Delete</button>
    </li>
        ))}
      </ul>
    </>
  )
}

export default App
