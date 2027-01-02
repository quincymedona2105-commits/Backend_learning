
import React, { useState, useEffect } from 'react'

const Task_3 = () => {

const [products,setProducts] = useState([])
const [prices,setPrices] = useState("")
const [sorting,setSorting] = useState("")
const [search,setSearch] = useState("")
const [cat,setCat] = useState("")

const fetchdatas = async () => {
  try {
    const res = await fetch("https://dummyjson.com/products")
    const change = await res.json()
    setProducts(change.products)
  } catch (error) {
    console.log(error);
  }
}

useEffect(() => {
  fetchdatas()
}, [])

let copy = [...products]

const handleChange = (e) => {
  setPrices(e.target.value)
}

if(prices=="above1000"){
  copy = copy.filter((e)=>e.price>1000)
}
if(prices=="above500"){
  copy = copy.filter((e)=>e.price>500)
}
if(prices=="below1000"){
  copy = copy.filter((e)=>e.price<1000)
}
if(prices=="below500"){
  copy = copy.filter((e)=>e.price<500)
}

const handleSort = (e) => {
  setSorting(e.target.value)
}

if(sorting=="high"){
  copy = copy.sort((a,b)=>a.price - b.price)
}
if(sorting=="low"){
  copy = copy.sort((a,b)=>b.price - a.price)
}

const handleSearch = (e) => {
  setSearch(e.target.value)
}

if(search){
  copy = copy.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))
}

const catagory = products.map((e)=>e.category)
const duplicate = [...new Set(catagory)]

const handlecat = (e) => {
  setCat(e.target.value)
}

if(cat){
  copy = copy.filter((e)=>e.category==cat)
}

return (<>

  <input type='text' onChange={handleSearch}/>

  <select onChange={handlecat}>
    <option value="">All</option>
    {duplicate.map((e,i)=>
      <option key={i} value={e}>
        {e}
      </option>
    )}
  </select>

  <select onChange={handleChange}>
    <option value="">All</option>
    <option value="above1000">Above 1000</option>
    <option value="above500">Above 500</option>
    <option value="below1000">Below 1000</option>
    <option value="below500">Below 500</option>
  </select>

  <select onChange={handleSort}>
    <option value="">All</option>
    <option value="high">Low to High</option>
    <option value="low">High to Low</option>
  </select>

    <div>
      <table border={1} cellPadding={5} cellSpacing={8}>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Product Category</th>
            <th>Product Price</th>
          </tr>
        </thead>

          <tbody>
            {copy.length==0?<tr><td>No data found</td></tr>:copy.map((e,i)=>{
              return (
              <tr key={i}>
                <td>{e.title}</td>
                <td>{e.category}</td>
                <td>{e.price}</td>
              </tr>
              )
            })}
          </tbody>
      </table>
    </div>
  </>
  )
}

export default Task_3
