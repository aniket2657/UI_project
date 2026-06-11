import React from 'react'
import RightCardContent from './RightCardContent'

const Rightcard = (props) => {
  return (
    <div className="h-[550px] w-[300px] bg-red-500 rounded-4xl overflow-hidden relative shrink-0">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt=""
      />
      <RightCardContent id = {props.id} tag = {props.tag}/>
    </div>
  )
}

export default Rightcard