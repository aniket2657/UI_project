import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  return (
    <div className='flex justify-between items-center pb-20 gap-10 h-[90vh]'>
      <Leftcontent />
      <Rightcontent users = {props.users}/>
    </div>
  )
}

export default Page1content