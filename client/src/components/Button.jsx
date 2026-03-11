import React from 'react'

const Button = ({children, variant = ''}) => {
    const variantStyles = {
        red: 'bg-red-800 text-white',
        black: 'bg-black text-white',
    }

  return (
    <button className={variantStyles[variant]}>{children}</button>
  )
}

export default Button