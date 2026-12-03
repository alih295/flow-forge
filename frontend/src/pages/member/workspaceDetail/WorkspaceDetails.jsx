import React from 'react'
import { useParams } from 'react-router-dom'
import MemberWorkspaceHeader from '../../../components/member/workspace/MemberWorkspaceHeader'
import WorkspaceOverview from '../../../components/member/workspace/WorkspaceOverview'
import TeamMembers from '../../../components/member/workspace/TeamMembers'
import RecentTasks from '../../../components/member/workspace/RecentTasks'

function WorkspaceDetails() {
    const {id} = useParams()
    console.log(id)
  return (
    <section className='w-full flex flex-col gap-10  min-h-screen bg-bg-soft p-6'>
        <MemberWorkspaceHeader/>
        <WorkspaceOverview/>
        <RecentTasks/>
        <TeamMembers/>
    </section>
  )
}

export default WorkspaceDetails