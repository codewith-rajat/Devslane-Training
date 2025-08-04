import { useState } from 'react'
import Navbar from './Components/Navbar'
import TaskManager from './Components/TaskManager'

function App() {

  return (
    <div className='text-gray-900'>
      <Navbar />
      <div>
        <TaskManager />
      </div>
    </div>
  )
}

export default App
