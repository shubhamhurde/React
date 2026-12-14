import React from 'react'

const RightCardContent = () => {
  return (
      <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between '>
         <h2 className='bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>1</h2>
        <div className='text-lg leading-normal'>
              <p className='text-xl leading-normal text-white mb-14'>Prime costomer that have access to bank credit and satisfied with the current product.</p>
          
         <div className='flex justify-between'>
           <button className='bg-blue-500 text-white font-medium px-8 py-3 rounded-full '>Satisfied</button>
           <button  className='bg-blue-500 text-white font-medium px-4 py-3 rounded-full '><i className="ri-arrow-right-line"></i></button>
         </div>

       </div>    
     </div>  
    
  )
}

export default RightCardContent