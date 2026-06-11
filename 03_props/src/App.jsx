import React from 'react'
import Card from './components/Card'
const App = () => {
  return (
    // <div className='parent'>
    //   <div className="card">
    //   <img src="https://images.unsplash.com/photo-1778875774934-8d301a9b3ac0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D" alt="" />
    //     <h1>aniket jakhmola</h1>
    //     <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
    //     <button>view profile</button>
        
        
    //   </div>
    //   <div className="card">
    //   <img src="https://images.unsplash.com/photo-1778875774934-8d301a9b3ac0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D" alt="" />
    //     <h1>aniket jakhmola</h1>
    //     <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
    //     <button>view profile</button>
        
        
    //   </div>
    //   <Card/>
    //        <Card/>
    //        <Card/>
    //        <Card/>

    // </div>
    <div className='parent'>
    <Card user = 'Aman' age = '18' img = 'https://images.unsplash.com/photo-1778510093540-0da0986f7d95?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3OHx8fGVufDB8fHx8fA%3D%3D'></Card>
    <Card user = 'aniket' age = '28' img = 'https://plus.unsplash.com/premium_photo-1777272105742-719089a7ebaf?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4MXx8fGVufDB8fHx8fA%3D%3D'></Card>
    <Card user = 'sarthak' age = '8' img = 'https://images.unsplash.com/photo-1779202568226-bac221a0081b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4Nnx8fGVufDB8fHx8fA%3D%3D'></Card>

    </div>
  )
}


export default App
