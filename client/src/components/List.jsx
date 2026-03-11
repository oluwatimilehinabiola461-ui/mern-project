import React from 'react'

function List() {
    const items = ['Laptop', 'Phones', 'Mouse', 'Keyboard', 'Monitor', 'Headphones']
    
    return (
        <div>
        <h2>Items List</h2>
        <ul>
            {items.map((item, index) => (
            <li key={index}>{item}</li>
            ))}
        </ul>
        </div>
    )
}

export default List