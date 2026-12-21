// import React, { useState } from 'react'

// const App = () => {

//   const [arr, setArr] = useState(["HTML", "CSS","JavScript","Node"])

//   const handleClick = () => {
//     const copy = [...arr,"React"]
//     setArr(copy)
//   }

//   const update = (userid) => {
//     const copy = [...arr]
//     const updatedata = copy.map((e,i)=>i==userid?"SQL":e)
//     setArr(updatedata)
//   }

//   const handledelete = (userid) => {
//     const copy = [...arr]
//     const deletedata = copy.filter((e,i)=>i!==userid)
//     setArr(deletedata)
//   }


//   return (
//     <>
//       <div>
//         {arr.map((e, i) => (
//           <div key={i}>
//             <h2>{e}</h2>
//             <button onClick={handleClick}>Add Skill</button>
//             <button onClick={()=>update(i)}>Update Skill</button>
//             <button onClick={()=>handledelete(i)}>Delete Skill</button>
//           </div>
//         ))}
//       </div>
//       {/* <button onClick={handleClick}>Add Skill</button> */}
//     </>
//   )
// }

// export default App

import React from 'react'
import Task_1 from './components/Task_1'
import Task_2 from './components/Task_2'
import Task_3 from './components/Task_3'
import Task_4 from './components/Task_4'
import Task_5 from './components/Task_5'
import Task_6 from './components/Task_6'

const App = () => {
  return (<>
    <Task_1/>
    <Task_2/>
    <Task_3/>
    <Task_4/>
    <Task_5/>
    <Task_6/>
  </>
  )
}

export default App