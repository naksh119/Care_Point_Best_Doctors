import React from 'react'
import "./Button.css"

function Button({title}) {
  return (
    <>
      <button className='bg-[#1a9bdc] h-10 w-30 rounded-full font-bold border-none
       outline-none text-center letter-spacing-1.2 text-[#ffffff] 
       cursor-pointerfont-[Mostela, sans-serif]'>
           {title}
      </button>
    </>
  )
}

export default Button
