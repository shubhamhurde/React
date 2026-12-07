import React from 'react'
import Card from '../components/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Shubham' age={23} img='https://images.unsplash.com/photo-1794817592418-abef2366bdaf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      <Card user='Harshal' age={24} img='https://images.unsplash.com/photo-1794817717401-28dd70afe9dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      <Card user='Rushikesh' age={23} img='https://images.unsplash.com/photo-1795105673805-b7141341be42?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
    </div>
  )
}

export default App