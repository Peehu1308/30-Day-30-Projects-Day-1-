import React from 'react'

export const Header = () => {
  return (
    <div className='w-full flex justify-between p-4 items-center'>
        <p className='text-3xl underline italic rounded-lg bg-gradient-to-r from-[#8338EC] to-[#B923FF] bg-clip-text text-transparent p-2 inline-block'>Peehu Mishra</p>
        <div className='flex justify-between gap-4'>
            <a className='text-xl' href='https://www.linkedin.com/in/peehu-mishra/'>LinkedIn</a>
            <a className='text-xl' href="https://github.com/Peehu1308">Github</a>
            
        </div>

        
    </div>
  )
}
