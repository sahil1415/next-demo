import React from 'react'
import users from '@/app/dummy_users'

// params is actually a promise which gets resolved into a id of type string
const UserDetails= async ({params} : {params : Promise<{id : string}>}) => {
    const {id} = await params;
    console.log(id);
  return (
    <div className='h-200 text-5xl flex flex-col items-center justify-center gap-10'>
        <h1>User Details</h1>
        <p className='text-3xl'>{`Showing details for user id -  ${id}`}</p>
    </div>
  )
}

export default UserDetails