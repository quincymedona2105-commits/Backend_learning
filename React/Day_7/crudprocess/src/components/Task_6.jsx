
import React, { useState } from 'react'
const Task_6 = () => {
const [cart, setCart] = useState([
{ id: 1, name: "Laptop", price: 45000, qty: 1 },
{ id: 2, name: "Mouse", price: 500, qty: 2 }])

const [name, setName] = useState("")
const [price, setPrice] = useState("")

const adding = () => {
const newProduct = {id: cart.length + 1,name: name,price: Number(price),qty: 1}
setCart([...cart, newProduct])
setName("")
setPrice("")
}
const updatePrice = (userid) => {
const copy = cart.map((e) =>e.id === userid? { ...e, price: 40000 }: e)
setCart(copy)
}
const deletedata = (userid) => {
const copy = cart.filter((e) => e.id !== userid)
setCart(copy)
}
const total = cart.reduce((sum, e) => sum + (e.price * e.qty), 0)

const clear = () => {
setCart([])
}

return (<>
<div>

<h1>E-commerce Shopping Cart</h1>

<input type="text" placeholder="Enter Product Name" value={name} onChange={(e) => setName(e.target.value)}/>

<input type="number" placeholder="Enter Product Price" value={price} onChange={(e) => setPrice(e.target.value)}/>

<button onClick={adding}>Add Product</button>

<hr />

<h2>Cart Products</h2>

{cart.map((e) => (
<div key={e.id}>

<h3>ID: {e.id}</h3>
<h3>Name: {e.name}</h3>
<h3>Price: ₹{e.price}</h3>
<h3>Quantity: {e.qty}</h3>
<h3>Subtotal: ₹{e.price * e.qty}</h3>

<button onClick={() => updatePrice(e.id)}>
Update Price
</button>

<button onClick={() => deletedata(e.id)}>
Remove Product
</button>

<hr />

</div>
))}
<button onClick={clear}>Clear Cart</button>

<hr />
<h2>Total Cart Amount: ₹{total}</h2>

</div>
</>
)
}

export default Task_6


