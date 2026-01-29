
import React from 'react';
import { useLoaderData } from 'react-router-dom';
import SingleParson from './SingleParson';

const User2 = () => {
    const useData = useLoaderData()
 
    return (
        <div className='grid gap-6'>
           {
            useData.map(parson=><SingleParson key={parson.id} parson={parson}></SingleParson>)
           }
        </div>
    );
};

export default User2;