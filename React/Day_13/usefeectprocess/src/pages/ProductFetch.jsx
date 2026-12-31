import React, { useState } from 'react'

const [userdata,setUserData] = useState([])
const ProductFetch = () => {

const fetchdata = async () => {
    try {
        const getdata = await fetch("https://dummyjson.com/users")

    const change = getdata.json

    setUserData(change.users)
    }
    catch(error){

    }
    
    fetchdata()

}
  return (<>
        <h1>
            {userdata.map((e)=>
            <div key={e.id}>
                <h1>
                    {e.firstname}
                </h1>
            </div>)}
        </h1>
  </>
  )
}

export default ProductFetch
