
import React, { useState } from 'react'

const Task_4 = () => {

  const [login, setLogin] = useState(false)
  const [show, setShow] = useState(false)
  const [dark, setDark] = useState(false)
  const [quantity, setQuantity] = useState(5)
  const [marks, setMarks] = useState(75)
  const [edit, setEdit] = useState(false)
  const [active, setActive] = useState(true)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(["Apple", "Mango", "Banana"])
  const [name, setName] = useState("")

  const handleClick = () => {
    setName("")
    setEdit(!edit)
  }

  return (
    <div style={{ backgroundColor: dark ? "black" : "white", color: dark ? "white" : "black", minHeight: "100vh", padding: "20px" }}>

      <h1>Conditional Rendering</h1>

      <hr />

      <h2>1. Login and Logout</h2>

      <h3>{login ? "Welcome User" : "Please Login"}</h3>

      <button onClick={() => setLogin(!login)}>{login ? "Logout" : "Login"}</button>

      <hr />

      <h2>2. Show and Hide Password</h2>

      <input type={show ? "text" : "password"} placeholder="Enter Password" />

      <button onClick={() => setShow(!show)}>{show ? "Hide Password" : "Show Password"}</button>

      <hr />

      <h2>3. Dark Mode and Light Mode</h2>

      <button onClick={() => setDark(!dark)}>{dark ? "Light Mode" : "Dark Mode"}</button>

      <hr />

      <h2>4. Product Stock Status</h2>

      <h3>Product: Laptop</h3>

      <h3 style={{ color: quantity > 0 ? "green" : "red" }}>{quantity > 0 ? "In Stock" : "Out of Stock"}</h3>

      <button onClick={() => setQuantity(quantity > 0 ? 0 : 5)}>{quantity > 0 ? "Remove Stock" : "Add Stock"}</button>

      <hr />

      <h2>5. Student Pass or Fail</h2>

      <h3>Marks: {marks}</h3>

      <h3 style={{ color: marks >= 40 ? "green" : "red" }}>{marks >= 40 ? "Pass" : "Fail"}</h3>

      <button onClick={() => setMarks(marks >= 40 ? 30 : 75)}>Change Marks</button>

      <hr />

      <h2>6. Add and Update Button</h2>

      <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)} />

      <button onClick={handleClick}>{edit ? "Update" : "Add"}</button>

      <hr />

      <h2>7. Active and Inactive Status</h2>

      <h3 style={{ color: active ? "green" : "red" }}>
        {active ? "Active" : "Inactive"}
      </h3>

      <button onClick={() => setActive(!active)}>
        {active ? "Make Inactive" : "Make Active"}
      </button>

      <hr />

      <h2>8. Loading and Data Status</h2>

      <h3>
        {loading ? "Loading..." : data.length === 0 ? "No Data Found" : "Available Data"}
      </h3>

      <button onClick={() => setLoading(!loading)}>
        {loading ? "Stop Loading" : "Start Loading"}
      </button>

      <button onClick={() => setData([])}>
        Remove Data
      </button>

      <button onClick={() => setData(["Apple", "Mango", "Banana"])}>
        Add Data
      </button>

      <hr />

      <h2>9. Change Text and Background Colour</h2>

      <div style={{ backgroundColor: active ? "lightgreen" : "lightcoral", color: active ? "darkgreen" : "darkred", padding: "20px", width: "200px" }}>
        {active ? "Success Message" : "Warning Message"}
      </div>

      <button onClick={() => setActive(!active)}>
        {active ? "Change to Warning" : "Change to Success"}
      </button>

    </div>
  )
}

export default Task_4
