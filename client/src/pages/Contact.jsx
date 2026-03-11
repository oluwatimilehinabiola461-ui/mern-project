import React from 'react'

function Contact() {
    return (
        <div>
            <h1>This is our Contact Page</h1>
            <div>
                <Link to='about' className='px-4 font-bold text-blue-500'> About </Link>
                <Link to='/' className='px-4 font-bold text-blue-500'> Home </Link>
            </div>
        </div>
    )
}

export default Contact