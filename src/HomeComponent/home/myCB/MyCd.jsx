
import React from 'react';
import { useNavigate } from 'react-router-dom';

const MyCd = () => {
    const use = useNavigate()


    return (
        <div className='bg-amber-300'>
            

            <div className='bg-amber-300'>
                 <div className=''> 
                    <button className='btn' onClick={()=>use(-1)}>Go Back</button>
                   
                 
                 </div>
                <img src="/clean-modern-resume-portfolio-cv-template_120329-3603.jpg" alt="" srcset="" />
              
            </div>

           
        </div>
    );
};

export default MyCd;