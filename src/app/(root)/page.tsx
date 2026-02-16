import React from 'react'
import Hello from '../../../components/hello'

const Page = () => {   // React Arrow functional component

    console.log(`What type of component, I am?`)
  return (
    <>
        <div className='h-200 text-5xl flex items-center justify-center'>
          Welcome to Next.js
        </div>
        <Hello/>
    </>
  )
}
export default Page


// also valid 
// function page (){
//     return 
//     <div>

//     </div>
// }
// export default page;