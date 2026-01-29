

import React from 'react';
import { Link } from 'react-router-dom';

const Skill = ({skill}) => {
    const { level ,id , name , icon , programming} = skill
    
    return (
        <div>
            <div className='card-contain gap-5 hover:shadow-xl  transform translate duration-300 hover:scale-110 hover:shadow-fuchsia-400 '>
               <img  src={icon} alt={name} className="w-14 h-14 shadow-emerald-50 shadow-xl mx-auto" />
                <h1 className='text-2xl'>{name}</h1>
                <h2>{programming}</h2>
                <h1>{level}</h1>
                <div className='py-2 duration-300 ease-in-out animation'>
                    <Link to={`/framework/${id}`}>
                  <button  className='btn animation translate duration-100 hover:scale-105 shadow-xl hover:shadow-fuchsia-400'>Framework</button>
                </Link>
                </div>
            </div>
        </div>
    );
};

export default Skill;