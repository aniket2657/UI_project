import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  return (
    <div  id = "right" className=" flex flex-nowrap gap-10 p-6 w=2/3 overflow-x-auto">
      {props.users.map(function(elem,idx){
        return <Rightcard key= {idx} id= {idx} img = {elem.img} tag = {elem.tag}/>
      })} 
         </div>
  )
}

export default Rightcontent