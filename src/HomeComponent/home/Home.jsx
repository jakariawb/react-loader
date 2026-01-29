

import React, { useEffect, useState } from 'react';

import { IoLogOutSharp } from "react-icons/io5";
import './Home.css'
import { Link, useLoaderData } from 'react-router-dom';
import Skill from './skill/skill';
import Social from './social/Social';
import MoreLarne from '../../moreLarn/MoreLarne';
import { FaSmile } from "react-icons/fa";

const Home = () => {

  const [social, setSocial] = useState([])
  const [moreLarne, setMoreLarne] = useState([])
  useEffect(() => {
    fetch("social.json")

      .then(res => res.json())
      .then(data => setSocial(data))
  }, [])

  const skills = useLoaderData()

  useEffect(() => {
    fetch('moreLarn.json')
      .then(res => res.json())
      .then(data => setMoreLarne(data))
  }, [])

  return (
    <div>
      <div className=' header w-[97vw] h-[60vh] relative py-10 mb-10   my-10 grid item-center px-20'>
        <div className='relative'>
          <h1 className='text-2xl text-amber-50 font-bold'>Welcome To My Portfolio</h1>
          <Link to={`/my`}>
            <button className='btn mt-7'>My CB <IoLogOutSharp /> </button>
          </Link>

        </div>
        <div className='absolute top-0 right-0 top-'>
          <img className='h-[60vh] duration-100  delay-70 pt-4 hover:shadow-xl hover:shadow-blue-200' src="/pngtree-barbie-doll-characters-for-children-png-image_14430075.png" alt="" srcset="" />
        </div>
      </div>

      <div className='hero-div mt-10 grid lg:grid-cols-2 md:grid-cols-1 md:justify-center  lg:mx-60'>
        <div className=''>
          <h1 className='text-4xl font-light font-mono text-red-500'><span className='text-yellow-300 animate-spin'> <FaSmile /></span> Who I Am</h1>
          <h1 className='text-2xl'>
            I am a Frontend Developer who enjoys building modern, responsive, <br /> and user-friendly web interfaces. <br />
            <span className='text-3xl text-red-500'>I work with HTML, CSS, JavaScript, React, React Router, Tailwind CSS, and Node.js</span> to create clean designs and smooth user experiences.
            I love learning new technologies and turning ideas into real-world web applications.
          </h1>
        </div>

        <img className='img-div flex justify-center h-100 items-center animation transition hover:scale-105 duration-1000 delay-150' src="/public/a1687beb-0cf7-4a5c-acee-8f8ec063e3f3.jpg" alt="" srcset="" />

      </div>

      <h1 className='text-center font-bold text-4xl py-10 text-neutral-600 '> My Skills</h1>
      <div className='grid lg:grid-cols-4 md:grid-cols-2  gap-6 mx-2'>
        {
          skills.map(skill => <Skill key={skill.id} skill={skill}></Skill>)
        }


      </div><br />

      <h1 className='text-3xl text-center py-10 font-bold  bg-red-100'> My Social Profiles </h1>
      <div className='grid lg:mt-2   md:mt-10 gap-4 lg:grid-cols-4  md:grid-cols-2 '>
        {
          social.map(site => <Social key={site.id} site={site}></Social>)
        }
      </div>
      <div className=' grid grid-cols-3 gap-10 mt-10'>

        {
          moreLarne.map((larne, index) => <MoreLarne index={index} larne={larne}></MoreLarne>)
        }

      </div>
    </div>



  );
};

export default Home;