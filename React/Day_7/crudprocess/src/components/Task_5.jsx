
import React, { useState } from 'react'

const Task_5 = () => {

    const [product, setProduct] = useState({
        name: "Laptop",
        price: 45000,
        stock: 10
    })

    const adding = () => {
        setProduct({ ...product, brand: "Dell" })
    }

    const updatePrice = () => {
        setProduct({ ...product, price: 50000 })
    }

    const increase = () => {
        setProduct({ ...product, stock: product.stock + 1 })
    }

    const decrease = () => {
        if (product.stock > 0) {
            setProduct({ ...product, stock: product.stock - 1 })
        }
    }

    const deleteBrand = () => {
        const { brand, ...rest } = product

        setProduct(rest)
    }

    return (<>
            <div>
                <h1>Product Management</h1>

                <h2>Name: {product.name}</h2>
                <h2>Price: ₹{product.price}</h2>
                <h2>Stock: {product.stock}</h2>
                <h2>Brand: {product.brand}</h2>

                <button onClick={adding}>Add Brand</button>

                <button onClick={updatePrice}>Update Price</button>

                <button onClick={increase}>Increase Stock</button>

                <button onClick={decrease}>Decrease Stock</button>

                <button onClick={deleteBrand}>Delete Brand</button>

                <hr />
            </div>
        </>
    )
}

export default Task_5
