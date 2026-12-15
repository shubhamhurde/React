import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className ='h-full w-70 overflow-hidden shrink-0 relative rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.img} alt="img not found" />
      <RightCardContent id={props.id} color={props.color} tag={props.tag} intro={props.intro}/>
  </div>
   
  )
}

export default RightCard