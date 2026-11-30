import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Server, Layout, Database, Code2, Wrench,Users} from 'lucide-react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="text-blue-400" size={24} />,
    skills: ["React.js", "Tailwind CSS", "HTML", "CSS", "JavaScript"]
  },
  {
    title: "Backend",
    icon: <Server className="text-green-400" size={24} />,
    skills: ["Node.js", "Express.js", "REST APIs", "WebSockets"]
  },
  {
    title: "Database",
    icon: <Database className="text-purple-400" size={24} />,
    skills: ["MongoDB", "MySQL"]
  },
  {
    title: "Languages",
    icon: <Code2 className="text-yellow-400" size={24} />,
    skills: ["C++", "Python", "JavaScript", "Java"]
  },
  {
    title: "Tools",
    icon: <Wrench className="text-gray-400" size={24} />,
    skills: ["Git", "GitHub", "VS Code", "Postman"]
  },
  {
    title: "Soft Skills",
    icon: <Users className="text-gray-400" size={24} />,
    skills: ["Problem Solving", "Teamplayer", "Adaptability"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  }
};

const TechStack = () => {
  return (
    <SectionWrapper id="tech" className="relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6"><span className="text-gradient">Tech Stack</span></h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg font-light">
          Technologies and tools I work with to build high-performance applications.
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skillCategories.map((category, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            className="glass-panel p-8 rounded-3xl group relative overflow-hidden flex flex-col items-start"
          >
            {/* Subtle Inner Glow on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
            
            <div className="flex items-center gap-4 mb-8 relative z-10 w-full">
              <div className="p-3 bg-white/[0.03] rounded-2xl border border-white/[0.05] group-hover:border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-all duration-500">
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors duration-300">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2 relative z-10">
              {category.skills.map((skill, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-1.5 text-sm font-medium bg-zinc-900/50 border border-white/[0.05] rounded-xl text-zinc-400 group-hover:text-zinc-200 group-hover:border-white/10 transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default TechStack;
