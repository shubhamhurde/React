import React from 'react'

const App = () => {

   const pageScrolling  = () =>{
    console.log('page scrolling...');
   }
  return ( 
      <div onWheel ={(elem)=>{
        console.log(elem) 

        // pageScrolling()

      }}>
         <div className="page1"></div>
         <div className="page2"></div>
         <div className="page3"></div>
      </div>
  )
}

export default App
// import React from 'react'

// const App = () => {
      
//   function inputChanging(value){
//     console.log(value)
//   }

//   return (
//     <div>
//          <input onChange={function(elem){
//              inputChanging(elem.target.value)
//          }} 
//          type='text' 
//          placeholder='Enter Name' />
        
//     </div>
//   )
// }

// export default App