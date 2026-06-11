import React from 'react'

const RightCardContent = (props) => {
  return (

      <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
        <h2 className='bg-white text-2xl font-bold rounded-full h-12 w-12 p-8 flex justify-center items-center'> {props.id+1}</h2>
        <div>
            <p className="text-xl leading-normal text-white mb-8">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa labore placeat quam possimus obcaecati tempore.
        </p>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white font-semibold px-8 py-2 rounded-full '>{props.tag}</button>
              <button className="bg-blue-600 text-white font-semibold px-4 py-3 rounded-full">
                <i className="ri-arrow-right-long-fill"></i></button>
            </div>
        </div>
            </div>
 
   
  )
}

export default RightCardContent

