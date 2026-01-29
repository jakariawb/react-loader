

import React from 'react';

const MoreLarne = ({larne}) => {
    const {name , logo} = larne
    return (
        <div className=' flex justify-center'>
            <div className=' contain flex items-center text-4xl '>
                 <img className='h-20 w-20 rounded-4xl' src={logo} alt="" srcset="" />
                <h1>{name}</h1>
               
            </div>
        </div>
    );
};

export default MoreLarne;