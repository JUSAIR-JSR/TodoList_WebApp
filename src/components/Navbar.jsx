import React from 'react'

function Navbar() {
  return (
    <div className="flex items-center justify-between p-4 bg-violet-600 text-white">
        <h2>Todo App</h2>
        <nav className='flex '>
            <ul className='flex space-x-4'>
                <li className='transition duration-300 hover:text-blue-200 cursor-pointer'>Home</li>
                <li className='transition duration-300 hover:text-blue-200 cursor-pointer'>Add Task</li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar