import { useState } from 'react'

import './App.css'
import Banner from './componets/banner'
import Box from './componets/box'

function App() {

  return (
    <div className='min-h-screen bg-black'>
      <div className='p-5'>
        <Banner/>

        <div className='grid grid-cols-2 mt-4'>
          <Box 
  title="Instamart Clone" 
  text="A fully functional e-commerce web app with AI-powered recommendations and real-time cart updates." 
/>

<Box 
  title="DocNow" 
  text="A medical app that lets users book appointments, chat with doctors, and store medical history securely." 
/>

<Box 
  title="Club Management App" 
  text="An app for managing college clubs, events, and member activities with notifications and dashboards." 
/>

<Box 
  title="Interactive 3D Portfolio." 
  text="A portfolio website built with Three.js showcasing 3D interactive projects and animations." 
/>


        </div>
      </div>
      
    </div>
  )
}

export default App
