import React from 'react'
import { Header } from './header'

const Banner = () => {
  return (
    <div className='bg-[#1E0044] text-white rounded-lg shadow-lg'>
        <Header/>
        <div className='text-center flex items-center justify-center p-20 flex-col'>
            <p className='text-6xl'>
                I create <span className='bg-gradient-to-r from-[#8338EC] to-[#9C2EF5] bg-clip-text text-transparent'>beautiful</span> websites and <span className='block'>  web apps.</span>
            </p>
            <p className='text-2xl pt-4 text-gray-600'>I would like to work with people from allover the world.</p>
        </div>
        <div className='flex justify-end b-3 p-5'>
            available for freelance work.
        </div>
    </div>
  )
}

export default Banner