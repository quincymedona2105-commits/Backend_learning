
import React, { useState, useEffect } from 'react'

const Task_1 = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [age, setAge] = useState("")
  const [course, setCourse] = useState("")

  const [show, setShow] = useState([])
  const [edit, setEdit] = useState(null)

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || []
        setShow(data)
  }, [])

  const handleClick = () => {

    if (!name || !email || !age || !course) {
      alert("Please fill all fields")
      return
    }

    const student = { name, email, age, course }

    const updated = edit === null? [...show, student]:show.map((e, i)=> i === edit?student : e)

    setShow(updated)
    localStorage.setItem("students", JSON.stringify(updated))

    setName("")
    setEmail("")
    setAge("")
    setCourse("")
    setEdit(null)
  }

  const deleting = (id) => {
    const updated = show.filter((e, i) => i !== id)
    setShow(updated)
    localStorage.setItem("students", JSON.stringify(updated))
  }

  const handleEdit = (e, i) => {
    setName(e.name)
    setEmail(e.email)
    setAge(e.age)
    setCourse(e.course)
    setEdit(i)
  }

  return (
    <>
      <h1>Student Management</h1>

      <input type="text" onChange={(e) => setName(e.target.value)} value={name} placeholder="Enter student name" />
      <br /><br />

      <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder="Enter email" />
      <br /><br />
      <input type="number" onChange={(e) => setAge(e.target.value)} value={age} placeholder="Enter age" />
      <br /><br />

      <input type="text" onChange={(e) => setCourse(e.target.value)} value={course} placeholder="Enter course" />
      <br /><br />

      <button onClick={handleClick}>{edit === null ? "Add Student" : "Update Student"}</button>

      <h2>Student Details:</h2>

      <h3>Total Students: {show.length}</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {show.map((e, i) => (
            <tr key={i}>
              <td>{e.name}</td>
              <td>{e.email}</td>
              <td>{e.age}</td>
              <td>{e.course}</td>
              <td>
                <button onClick={() => handleEdit(e, i)}>Edit</button>
                <button onClick={() => deleting(i)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default Task_1
