import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {
  const users =[
    {
      img:'https://plus.unsplash.com/premium_photo-1661574631918-8221a63dabc0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'Prime costomer that have access to bank credit and satisfied with the current product.', 
      tag:'Satisfied',
      color:'green'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661717375470-e003288cc16d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'Prime costomer that have access to bank credit and are not satisfied with the current service.', 
      tag:'Undeserved',
        color:'pink'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661590863910-69abf33b8f3f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'Customer from near-prime and sub-prime segment with no access to bank credit.', 
      tag:'Underbanked',
      color:'red'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661628660055-3212073391e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'Customer from prime segment with access to bank credit.',
      tag:'Average',
      color:'blue'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App