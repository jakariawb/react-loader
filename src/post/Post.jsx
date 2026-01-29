

import React from 'react';
import { useLoaderData } from 'react-router-dom';
import PostTitle from './PostTitle/PostTitle';

const Post = () => {
    const post = useLoaderData()
   
    return (
        <div className='grid gap-5'>
            <h1> post : {post.length}</h1>

            {
                post.map(item=><PostTitle key={item.id} item={item}></PostTitle>)
            }
        </div>
    );
};

export default Post;