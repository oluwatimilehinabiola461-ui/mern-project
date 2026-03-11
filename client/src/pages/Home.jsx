import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'



function Home() {
    return (
        <div className='my-4'>
            <h1>This is our Home Page</h1>
            <Button children='Log in' variant='red'/>
            <Button children="Get out" variant='black'/>
        </div>
    )
}

export default Home