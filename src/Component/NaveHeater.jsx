

import React from 'react';
import { NavLink } from 'react-router-dom';

const NaveHeater = () => {
    return (
        <nav className='md:flex gap-3 bg-amber-100 py-5  justify-center hidden'>
            {/* <NavLink className='bg-fuchsia-400 px-4 py-1 text-amber-50 font-bold' to='/NavHeader'>Home</NavLink> */}
            <NavLink className='bg-fuchsia-400 px-4 py-1 text-amber-50 font-bold' to='/Home'>Home</NavLink>
            <NavLink className='bg-fuchsia-400 px-4 py-1 text-amber-50 font-bold' to='/users'>Users</NavLink>
            <NavLink className='bg-fuchsia-400 px-4 py-1 text-amber-50 font-bold' to='/About'>About</NavLink>
            <NavLink className='bg-fuchsia-400 px-4 py-1 text-amber-50 font-bold' to='/NavHeader'>My inform</NavLink>
            <NavLink className='bg-fuchsia-400 px-4 py-1 text-amber-50 font-bold' to='/post'>Post</NavLink>
            <NavLink className='bg-fuchsia-400 px-4 py-1 text-amber-50 font-bold' to='/user2'>user2</NavLink>
        </nav>
    );
};

export default NaveHeater;