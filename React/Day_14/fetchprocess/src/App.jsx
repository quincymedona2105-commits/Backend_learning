
import React, { useState, useEffect } from 'react'

const App = () => {

  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("All")

  const fetchdata = async () => {
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json()

    setProducts(data.products)
      
    const unique = [...new Set(
      data.products.map((e) => e.category)
    )]

    setCategories(unique)
  }

  useEffect(() => {
    fetchdata()
  }, [])

  const handleChange = (e) => {
    setSearch(e.target.value)
  }

  const handleCategory = (e) => {
    setSelectedCategory(e.target.value)
  }

  const searchdata = products.filter((e) =>
    (e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.price.toString().includes(search)) &&
    (selectedCategory === "All" || e.category === selectedCategory)
  )

  return (
    <>
      

      <input type="text" placeholder="Search title or price" value={search} onChange={handleChange}/>

      <select value={selectedCategory} onChange={handleCategory}>
        <option value="All">All Categories</option>

        {categories.map((e, i) => (
          <option key={i} value={e}>{e}</option>
        ))}
      </select>


      {searchdata.length === 0 ? (<h2>No products found</h2>):(
        searchdata.map((e) => (
          <div key={e.id}>
            <h3>{e.title}</h3>
            <p>Price: {e.price}</p>
            <p>Category: {e.category}</p>
          </div>
        ))
      )}
    </>
  )
}

export default App
