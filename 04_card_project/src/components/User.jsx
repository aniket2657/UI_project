import React from 'react'

const User = (props) => {
    console.log(props)
  return (
    <div className='user'>
      <div style={{color:"white"}}>sarthak
      ,{props.name}
      </div>
    </div>
  )
}

export default User
