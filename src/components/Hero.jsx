import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import Button from './Button';
import LanyardCard from './LanyardCard';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-stretch pt-24 lg:pt-0 overflow-hidden">
      {/* Background glow effects handled by App.jsx */}
      
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8 lg:min-h-screen">
        <div className="lg:col-span-7 lg:self-center flex flex-col items-center lg:items-start text-center lg:text-left lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-sm font-medium mb-8 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.2)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
            </span>
            <span className="text-zinc-300">Available for new opportunities</span>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I'm <span className="text-gradient hover:opacity-80 transition-opacity cursor-default">Upendar Chaudhary</span>
            <br className="hidden md:block" />
            <span className="text-zinc-100"> Full Stack Developer</span>
          </motion.h1> 

          <motion.p 
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Building scalable, secure, and real-time web applications with modern technologies. Focusing on performance, accessibility, and exceptional user experiences.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href="#projects" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full sm:w-auto h-12 px-8">
                View Projects <ArrowRight size={18} />
              </Button>
            </a>
            <a href="#contact" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto h-12 px-8">
                <Mail size={18} /> Contact Me
              </Button>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:self-start relative z-20 w-full"
        >
          <LanyardCard />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
