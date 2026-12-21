
import React, { useState } from 'react'

const Task_3 = () => {

    const [products, setProducts] = useState(["Milk", "Rice", "Bread"])

    const adding = () => {
        const copy = [...products, "Apple", "Orange"]
        setProducts(copy)
    }

    const update = (userid) => {
        const copy = [...products]
        const updatedata = copy.map((e, i) =>i===userid ? "Butter" : e)
        setProducts(updatedata)
    }

    const deletedata = (userid) => {
        const copy = products.filter((e, i) => i !== userid)
        setProducts(copy)
    }

    const duplicate = () => {
        if (!products.includes("Milk")) {
            setProducts([...products, "Milk"])
        }
    }

    const sorting = () => {
        const copy = [...products]
        setProducts(copy.sort())
    }

    const clear = () => {
        setProducts([])
    }

    return (<>
        <div>
            {products.map((e, i) => (
                <div key={i}>
                <h1>{e}</h1>
                <button onClick={() => update(i)}>Update</button>
                <button onClick={() => deletedata(i)}>Delete</button>
        </div>
                ))}
        </div>
            <button onClick={adding}>Add Products</button>

            <button onClick={duplicate}>Add Milk</button>

            <button onClick={sorting}>Sort Products</button>

            <button onClick={clear}>Clear All</button><hr></hr>

        </>
    )
}

export default Task_3
