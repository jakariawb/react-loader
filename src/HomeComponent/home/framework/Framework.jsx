

import React from 'react';
import { useLoaderData, useNavigate } from 'react-router-dom';

const Framework = () => {
    const use = useLoaderData()
    const { framework, description } = use
    const navigate = useNavigate()
    const handelNavigate = ()=>{
        navigate(-1)
    }
    return (
        <div className='frame'>
            <div className='font-medium text-3xl text-center'>
                <h1 >{framework}</h1>
                <h1>{description}</h1>
            </div>
            <div tabIndex={0} className="collapse collapse-arrow mt-10   animation translate hover:scale-105 duration-100 hover:shadow-blue-500 hover:shadow-xl  bg-base-100 border-base-300 border">
                <div className="collapse-title font-semibold">Study Details & My Educational Background</div>
               <div>
                 <button className='btn' onClick={handelNavigate}>
                    Go Home
                </button>
                 <button className='btn' onClick={handelNavigate}>
                    Go Home
                </button>
               </div>
                <div className="collapse-content text-lg ">
                    My name is <span className='text-red-400'>MD JAKARIA JOMADDER</span>. <br /> I am 23 years old. I started my education at Hularhat High School, <br /> <span className='text-red-500'>where I completed my SSC in 2019</span>.
                    After that, I studied at Pirojpur Government Technical School and College, <br /> <span className='text-red-600'>where I completed my HSC in 2022</span> and gained technical knowledge and practical skills.
                    Currently, <br />I am studying for a Bachelor’s  <span className='text-red-600'>(Honours)</span> degree and I am now in my 2nd year. <br /> I am working hard to build my future and improve my skills so that I can achieve my career goals. <br />
                    I believe education is the key to success, <br /> and I am committed to learning and growing every day.
                    S
                </div>
            </div>

        </div>
    );
};

export default Framework;