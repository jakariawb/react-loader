
import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Mobil = () => {
     const user = useLoaderData();
     const {phone , age} = user
    return (
        <div className='border-2 '>
            <h1>Age : {age}</h1>
            <h1>Phone : {phone}</h1>
        </div>
    );
};

export default Mobil;