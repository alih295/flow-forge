import React from 'react'
import { User } from 'lucide-react'

function TaskComents() {
  return (
    <div>
        <h1 className='text-xl font-bold  capitalize'>comments & discussion</h1>

        <div className='w-full mt-5'>
            <div className='w-full flex items-center justify-between gap-4'>
                <span className='w-10 h-10 text-white flex items-center justify-center bg-gray-400 rounded-xl '><User size={18}/></span> <div className='flex flex-col flex-1'>
                    <p className='text-muted '>Admin user 2 hours ago</p>
                    <h1 className='text-lg font-semibold'>Please complete the login api first.</h1>
                </div>
            </div>
        </div>

        <div className='w-full mt-4 '>
            <input className='w-full border-b  outline-none  p-2 ' type="text" placeholder='Write a comment...' />
            <button className='mt-4 bg-dark text-white px-3 cursor-pointer py-1 rounded-full font-medium
            '>Send Comment</button>
        </div>

    </div>
  )
}

export default TaskComents