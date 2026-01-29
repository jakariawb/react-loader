

import React from 'react';
import { Link } from 'react-router-dom';


const Social = ({ site }) => {
    const { platform, icon, username, link, description } = site
    return (
        <div className=''>
            <div className='Social-cord mt-10 md:mt-1 animation translate duration-150 hover:scale-105'>
                <div className='bg-gray-500 p-5 rounded-xl'>
                    <div className='grid justify-center shadow-indigo-50 shadow-xl'>
                        <img
                            className='h-20 w-20 animate-bounce object-contain'
                            src={icon}
                            alt={platform}
                        />
                    </div>

                    <h1 className='title font-bold text-center'>{platform}</h1>

                    <Link to={link} className="flex flex-col items-center gap-3">
                        <h1 className='text-red-600 font-bold text-2xl'>{username}</h1>
                        <button className='btn'>Click Here</button>
                    </Link>

                    <p className='text-center mt-3'>{description}</p>
                </div>
            </div>
            
        </div>

    );
};

export default Social;


