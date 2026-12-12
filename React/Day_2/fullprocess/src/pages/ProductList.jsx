import React from 'react'
const products = [
  { id: 1, name: 'Wireless Headphones', price: 2499, category: 'Electronics', image: 'https://placeholder.com' },
  { id: 2, name: 'Mechanical Keyboard', price: 3999, category: 'Accessories', image: 'https://placeholder.com' },
  { id: 3, name: 'Running Shoes', price: 2999, category: 'Footwear', image: 'https://placeholder.com' },
  { id: 4, name: 'Smart Watch', price: 4499, category: 'Wearables', image: 'https://placeholder.com' },
  { id: 5, name: 'Laptop Backpack', price: 1499, category: 'Bags', image: 'https://placeholder.com' },
  { id: 6, name: 'Insulated Water Bottle', price: 799, category: 'Lifestyle', image: 'https://placeholder.com' },
  { id: 7, name: 'Gaming Mouse', price: 1899, category: 'Accessories', image: 'https://placeholder.com' },
  { id: 8, name: 'Desk Lamp', price: 1199, category: 'Home Office', image: 'https://placeholder.com' },
  { id: 9, name: 'Bluetooth Speaker', price: 2199, category: 'Electronics', image: 'https://placeholder.com' },
];

const ProductList = () => {
  return (
    <div>
    <h1 className=" font-bold mb-4">Product List</h1>
        <div className="grid grid-cols gap-4">
            {products.map(product => (
                <div key={product.id} className="border p-4 rounded shadow">
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-2" />
                    <h2 className="text-lg font-semibold">{product.name}</h2>
                    <p className="text-gray-600">Category: {product.category}</p>
                    <p className="text-gray-800 font-bold">Price: ₹{product.price}</p>
                </div>
            ))}
        </div>  
    </div>
  )
}

export default ProductList
