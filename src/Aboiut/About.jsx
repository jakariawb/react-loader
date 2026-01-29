

import React, { use } from 'react';

const About = ({promise}) => {

    const loader = use(promise)
    console.log(loader)
    return (
        <div>
           
        </div>
    );
};

export default About;