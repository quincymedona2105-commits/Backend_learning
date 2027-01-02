
import React, { useState, useEffect } from 'react'

const Task_2 = () => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchdata = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products")
      const data = await res.json()
      setProducts(data.products)
      setLoading(false)
    } catch (error) {
      setError("Something went wrong!")
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchdata()
  }, [])

  return (
    <div style={{ maxWidth: '1200px', margin: 'auto', padding: '24px', fontFamily: 'Arial' }}>
      <h2 style={{ textAlign: 'center', fontSize: '30px', color: '#1f2937' }}>Featured Products</h2>
      <h3 style={{ textAlign: 'center', color: '#059669', marginBottom: '25px' }}>Total Products: {products.length}</h3>

      {loading && <h2 style={{ textAlign: 'center' }}>Loading Products...</h2>}
      {error && <h2 style={{ textAlign: 'center', color: 'red' }}>{error}</h2>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {products.map((product) => (
          <div key={product.id} style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', border: '1px solid #e5e7eb' }}>
            <div style={{ position: 'relative', width: '100%', height: '200px', backgroundColor: '#f3f4f6' }}>
              <img src={product.images[0]} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: '#111827', color: 'white', padding: '5px 10px', borderRadius: '20px', fontSize: '12px' }}>{product.category}</span>
            </div>

            <div style={{ padding: '16px' }}>
              <h3 style={{ fontSize: '18px', color: '#111827', marginBottom: '8px' }}>{product.title}</h3>
              <p style={{ fontSize: '14px', color: '#4b5563', lineHeight: '1.5' }}>{product.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '12px' }}>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>${product.price}</span>
                <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>⭐ {product.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Task_2
