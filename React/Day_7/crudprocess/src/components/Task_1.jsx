import React, { useState } from 'react'

const Task_1 = () => {

  const [fruit, setFruit] = useState(["Apple", "Mango", "Banana"])

  const handleClick = () => {
    const copy = [...fruit,"Graps"]
    setFruit(copy)
  }

  const update = (userid) => {
    const copy = [...fruit]
    const updatedata = copy.map((e,i)=>i==userid?"Pineapple":e)
    setFruit(updatedata)
  }

  const handledelete = (userid) => {
    const copy = [...fruit]
    const deletedata = copy.filter((e,i)=>i!==userid)
    setFruit(deletedata)
  }


  return (
    <>
      <div>
        {fruit.map((e, i) => (
          <div key={i}>
            <h2>{e}</h2>
            <button onClick={()=>update(i)}>Update Fruit</button>
            
            <button onClick={()=>handledelete(i)}>Delete Fruit</button>
          </div>
        ))}
      </div>
      <button onClick={handleClick}>Add Fruit</button>

      <h1>Total Fruits: {fruit.length}</h1><hr></hr>
    </>
  )
}

export default Task_1;