import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCardContent from './RightCardContent'

const RightCard = () => {
  return (
    <div className ='h-full w-70 overflow-hidden shrink-0 relative rounded-4xl'>
      <img className='h-full w-full object-cover' src="https://plus.unsplash.com/premium_photo-1661574631918-8221a63dabc0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="img not found" />
      <RightCardContent />
  </div>
   
  )
}

export default RightCard