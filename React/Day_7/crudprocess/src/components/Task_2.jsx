import React, { useState } from 'react'

const Task_2 = () => {

const [numbers, setNumbers] = useState([10, 21, 23 ,27 ,20, 30, 40, 50])

const adding = () => {
    setNumbers(numbers.map(e => e + 10))
}

const deletedata = () => {
 setNumbers(numbers.filter(e => e % 2 !== 0))
}

const total = numbers.reduce((sum, e) => sum + e, 0)
  return (<>
    <div>
        {numbers.map((e,i)=>(
            <div key={i}>
                <h1>{e}</h1>
            </div>
            
        ))}
    </div>
    <button onClick={adding}>Add No</button>

     <button onClick={deletedata}>Delete Even No</button>
     
     <h2>SUM: {total}</h2><hr></hr>
  </>
  )
}

export default Task_2;