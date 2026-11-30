import React from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <SectionWrapper id="about">
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8"><span className="text-gradient">About Me</span></h2>
        
        <div className="space-y-6 text-lg md:text-xl text-zinc-400 font-light leading-relaxed">
          <p>
            I am a <strong className="text-zinc-100 font-medium">Full Stack Developer</strong> with a strong focus on the MERN stack. I build robust web applications that are scalable, secure, and intuitive.
          </p>
          <p>
            With a solid foundation in <strong className="text-zinc-100 font-medium">Data Structures and Algorithms (DSA)</strong> and system design, I approach complex problems logically. My experience extends to developing real-time systems and implementing secure authentication flows.
          </p>
          <p>
            Currently, I'm exploring new technologies to further refine my skills and build even more impactful digital products.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
