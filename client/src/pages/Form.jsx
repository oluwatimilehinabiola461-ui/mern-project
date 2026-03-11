import React from 'react'
// import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const Form = () => {
    const userSchema = z.object({
        name: z.string().trim().min(2, 'Name must be at least 2 characters long'),
        email: z.string().email('Invalid email address').min(5, 'Email must be at least 5 characters long'),
        password: z.string().min(6, 'Password must be at least 6 characters long'),
        confirmPassword: z.string().min(6, 'Confirm Password must be at least 6 characters long')
    }).refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword']
    })
    // const Navigate = useNavigate()
    const { register, handleSubmit, reset, formState : {errors}} = useForm({
        resolver: zodResolver(userSchema)
    }) 
    const submitForm = (data) => {
        console.log('form Submitted Successfully');
        
        console.log(data)
        reset()
    }
    // function handleSubmit(e) {
    //     e.preventDefault();
    //     Navigate("/login")
    // }
    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
            <form onSubmit={handleSubmit(submitForm)} className='w-full max-w-md bg-white rounded-lg shadow-md p-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-6 text-center'>Create Account</h2>

                {/* Name */}
                <fieldset className='mb-5'>
                    <label htmlFor="name" className='block text-sm font-medium text-gray-700 mb-2'>Name</label>
                    <input 
                        type="text" 
                        name="Name" 
                        placeholder='Enter Your Name'
                        className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
                    {...register('name')}/>
                    {errors.name && <p className='text-red-500 text-sm mt-1'>{errors.name.message}</p>}
                </fieldset>

                {/* Email */}
                <fieldset className='mb-6'>
                    <label htmlFor="email" className='block text-sm font-medium text-gray-700 mb-2'>Email</label>
                    <input 
                        type="email" 
                        name="Email" 
                        placeholder='Enter Your Email'
                        className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
                    {...register('email')}/>
                    {errors.email && <p className='text-red-500 text-sm mt-1'>{errors.email.message}</p>}
                </fieldset>

                {/* Password */}
                <fieldset className='mb-6'>
                    <label htmlFor="password" className='block text-sm font-medium text-gray-700 mb-2'>Password</label>
                    <input 
                        type="password" 
 
                        placeholder='Enter Your Password'
                        className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
                    {...register('password')}/>
                    {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password.message}</p>}
                </fieldset>

                 {/* confirm Password */}
                <fieldset className='mb-6'>
                    <label htmlFor="confirm-password" className='block text-sm font-medium text-gray-700 mb-2'>Password</label>
                    <input 
                        type="password" 
                        placeholder='Confirm Your Password'
                        className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
                    {...register('confirmPassword')}/>
                    {errors.confirmPassword && <p className='text-red-500 text-sm mt-1'>{errors.confirmPassword.message}</p>}
                </fieldset>

                {/* Submit Button */}
                <fieldset>
                    <button 
                        type="submit" 
                        // onClick={handleSubmit}
                        className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200 ease-in-out transform hover:scale-105'
                    >
                        Submit
                    </button>
                </fieldset>
            </form>
        </div>
    )
}

export default Form