

import React from 'react';
import { Link } from 'react-router-dom';

const SingleParson = ({parson}) => {
    console.log(parson)
    const {id , name, email} = parson
    return (
        <div className='border-3 border-blue-600 py-6 px-7 rounded-3xl text-center'>
            <h1>Name : {name}</h1>
            <h2>Email : {email}</h2>
            <Link to={`/usersNumber/${id}`}>
            <button className='btn'>Mor datalist</button>
            </Link>
        </div>
    );
};

export default SingleParson;