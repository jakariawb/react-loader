import React, { Suspense, useEffect , useState } from 'react';
import {  Link } from 'react-router-dom';
import FountUser from './FountUser';

const User = ({user}) => {
    const { id , name , email } = user
    const [useInfo , setInfo] = useState(false)



    const [users, setUsers] = useState(null);

useEffect(() => {
  fetch('/userData.json')
    .then(res => res.json())
    .then(data => {
      const singleUser = data.find(i => i.id === id);
      setUsers(singleUser);
    });
}, [id]);
console.log(users)
    return (
        <div className='py-10'>
            <div className='border-2 grid py-20 px-4 rounded-full border-blue-300'>
               <div className='grid justify-center'>
                <h1> Name : {name}</h1>
                <h1> Email: {email}</h1>
                <Link to={`/users/${id}`}>More details</Link>
                <button className='btn' onClick={()=>setInfo(!useInfo)}> {useInfo ? 'Show' : 'hide'} info</button>
                {
                 useInfo && <Suspense fallback={<span>loading.......</span>}>
                        <FountUser users={users}></FountUser>
                 </Suspense>
                }
               </div>
            </div>
        </div>
    );
};

export default User;