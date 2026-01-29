

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FountUser = ({users}) => {
    
    const [back , setBack] = useState(false)
   const handelUse =(i)=>{
       setBack(i)
   }
    const use = useNavigate()
    const backHandel = ()=>{
        use('/Home')
    }
    
   const {phone,age} = users 
    return (
        <div>
           {back  && <div>
                <h1>Phon : {phone}</h1>
            <h1>Age : {age}</h1>
            </div>}
           <div>
              <button onClick={backHandel} className='btn'>back Home</button>
              <button onClick={()=>handelUse(!back)} className='btn'>{back?'hide' : 'show'} </button>
           </div>
        </div>
    );
};

export default FountUser;