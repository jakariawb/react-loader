

import React from 'react';
import { useLoaderData } from 'react-router-dom';


const UserDetails = () => {
   const users = useLoaderData()
   
    return (
        <div>
            <h1>User details</h1>
            <h1>{users.name}</h1>
        </div>
    );
};

export default UserDetails;