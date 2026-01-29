
import React from 'react';
import { useLoaderData } from 'react-router-dom';
import User from '../use/User';

const Users = () => {

    const users = useLoaderData()
    
    return (

        
        <div className='grid gap-10 '>
            {
                users.map(user=><User user={user} key={user.id}>

                </User>)
            }
        </div>
    );
};

export default Users;