import { User2 } from 'lucide-react'
import React from 'react'

function TeamMembers() {
  return (
    <div>
        <h1 className='text-xl  font-semibold text-text'>Team Members</h1>

        <div className='w-full mt-5'>
            <div className='w-full flex items-center justify-between gap-4'>
                <span className='w-10 h-10
                 flex shrink-0 items-center justify-center rounded-full bg-gray-200'>
                    <User2 size={18}/>
                 </span>
                 <div className='flex flex-1 flex-col'>
                    <h1 className='capitalize text-lg font-semibold'>ali haider</h1>
                   <p className='text-muted'>workspace :  <span className='text-lg text-accent'>member</span></p> 
                 </div>
                 <span className='shrink-0 flex px-2 py-.5 bg-green-600/20 text-green-800 capitalize font-medium rounded-full '>active </span>
            </div>
        </div>
    </div>
  )
}

export default TeamMembers