import React from 'react';
import SectionWrapper from './SectionWrapper';
import Button from './Button';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Disaster Material Management System",
    description: "A role-based, real-time disaster resource management system optimizing logistics and supply chain tracking.",
    features: ["JWT Authentication & Role-Based Access Control", "Real-time inventory tracking (Socket.io)", "Shipment & logistics tracking","Multi-role dashboards"],
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/chaudhary-223/Disaster-Material-Management-System-DMMS-",
    live: "#"
  },
  {
    title: "Dynamic Search Engine Ranking System",
    description: "Built a Dynamic Search Engine Ranking System in C++ using OOP and DSA, where webpages are ranked based on relevance, and rankings change dynamically due to factors like user behavior, content updates, and algorithm changes.",
    features: ["Search Engine Algorithm Updates","Relevance-Based Ranking","Efficient Query Handling","Dynamic Ranking Simulation"],
    tech: ["C++", "STL", "DSA", "MySQL","HTML/CSS"],
    github: "https://github.com/chaudhary-223/DSERS",
    live: "#"
  },
  {
    title: "AI Projector Security System",
    description: "An AI-powered system designed to detect and prevent unauthorized projector interference.",
    features: ["TensorFlow-based detection", "Real-time device blocking", "Automated monitoring & alerts"],
    tech: ["Python", "C++", "TensorFlow", "OpenCV"],
    github: "https://github.com/chaudhary-223/AI-Based-Projector-Security-System-",
    live: "#"
  }
];

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6"><span className="text-gradient">Featured Projects</span></h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg font-light">
          Showcasing some of my recent work in building scalable systems.
        </p>
      </div>

      <div className="space-y-12 md:space-y-24">
        {projects.map((project, index) => (
          <div key={index} className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            
            {/* Project "Image" / Graphic Area */}
            <motion.div 
              className="w-full md:w-1/2 aspect-video rounded-2xl glass-panel relative overflow-hidden group flex items-center justify-center bg-gradient-to-br from-white/5 to-white/0"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 mix-blend-multiply" />
              
              {/* Decorative Tech pattern inside image area */}
              <div className="relative z-10 w-3/4 h-3/4 border border-white/10 rounded-xl bg-black/40 shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute w-[200%] h-[200%] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
                <h3 className="text-2xl font-bold text-white/80 z-20 px-6 text-center">{project.title}</h3>
              </div>
            </motion.div>

            {/* Project Content */}
            <div className="w-full md:w-1/2 space-y-6">
              <h3 className="text-3xl font-bold tracking-tight text-zinc-100">{project.title}</h3>
              <p className="text-lg text-zinc-400 font-light leading-relaxed">
                {project.description}
              </p>
              
              <ul className="space-y-2">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="px-3 py-1 text-xs font-semibold bg-white/10 rounded-md text-white">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="secondary" className="px-5 py-2.5" as="a" href={project.github} target="_blank">
                  <Github size={18} /> Code
                </Button>
                {<Button variant="primary" className="px-5 py-2.5" as="a" href={project.live} target="_blank">
                  <ExternalLink size={18} /> Demo
                </Button>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
