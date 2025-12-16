import React from 'react'

const Box = ({title,text}) => {
  return (
    <div className='bg-gradient-to-r from-[#8338EC] to-[#9C2EF5] text-white m-2 p-10 rounded-lg shadow-lg'>
      <h2 className='text-2xl font-bold mb-2'>{title}</h2>
      <p>{text}</p>
    </div>
  )
}

export default Box