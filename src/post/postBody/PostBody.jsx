

import React from 'react';
import { useLoaderData, useNavigate } from 'react-router-dom';

const PostBody = () => {
    const postLoader = useLoaderData()
   const navigate = useNavigate()
   const use1 = useNavigate()
   const handelPost = ()=>{
    use1('/Home')
   } 
    return (
        <div>
            <h1>Post Body</h1>
           <h1>{postLoader.title}</h1>
           <div>
            <button onClick={()=>navigate('/my')} className='btn'>GO HOME</button>
            <button onClick={handelPost} className='btn'>GO POST</button>
           </div>
        </div>
    );
};

export default PostBody;