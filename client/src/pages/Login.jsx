import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
    return (
        <div>
            <h1>Login</h1>
            <Link to='/' className='px-4 font-bold text-blue-500'> Home </Link>
            <Link to='/form' className='px-4 font-bold text-blue-500'> Form </Link>  
            <Link to='/about' className='px-4 font-bold text-blue-500'> About </Link>
            <Link to='/contact' className='px-4 font-bold text-blue-500'> Contact </Link>
        </div>
    )
}

export default Login