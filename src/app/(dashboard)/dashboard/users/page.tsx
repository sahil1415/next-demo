import React from 'react'
import Link from 'next/link'
import users from '../../../dummy_users';

const Users = () => {
    
    return (
        <div className='min-h-screen text-5xl flex flex-col items-center justify-center'>
            <h1 className='mb-10'>Users Dashboard</h1>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {users.map((user) =>
                    <div key={user.id} className='border rounded-xl p-6 w-75 shadow-md hover:shadow-xl transition'>
                        <Link href={`/dashboard/users/${user.id}`}>
                            <p className='text-2xl'>User Id - {user.id}</p>
                            <p className='text-xl mt-2'>User Name - {user.name}</p>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
export default Users
