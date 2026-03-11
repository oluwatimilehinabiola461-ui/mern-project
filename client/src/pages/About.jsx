import React from 'react'
import { Link } from 'react-router-dom'

function About() {
    return (
        <div>
            <h1>This is our About Page</h1>
            <div>
                <Link to='/' className='px-4 font-bold text-blue-500'> Home </Link>
                <Link to='contact' className='px-4 font-bold text-blue-500'> Contact </Link>
            </div>
        </div>
    )
}

export default About