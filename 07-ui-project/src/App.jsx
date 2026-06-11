import React from 'react'
import Section1 from './assets/components/Section1/Section1'
import Section2 from './assets/components/section2/Section2'
const App = () => {

const users = [
  {img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D ", 
    intro :" ", 
    tag:"Satisfied"
  },
  {img:"https://images.unsplash.com/photo-1771054244002-4445dc1da2eb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D ", 
    intro : " ", 
    tag:"Underserved"
  },
      {img:"https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D ", 
    intro : " ", 
    tag:"Underbanked"
  }
]

  return (
    <div>
      <Section1 users = {users}/>
        <Section2/>
    </div>
  )
}

export default App
