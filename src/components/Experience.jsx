import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Award, BookOpen, Briefcase,School,GraduationCap } from 'lucide-react';

const Experience = () => {
  return (
    <SectionWrapper id="experience" className="relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6"><span className="text-gradient">Experience & Education</span></h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg font-light">
          My academic journey, training, and achievements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Experience & Achievements */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="text-purple-400" size={28} />
            <h3 className="text-2xl font-semibold">Training & Achievements</h3>
          </div>

          <div className="relative pl-8 border-l border-white/10 space-y-10 before:absolute before:inset-y-0 before:-left-[0.5px] before:w-[1px] before:bg-gradient-to-b before:from-purple-500 before:to-transparent">
            
            <div className="relative">
              <div className="absolute -left-[41px] bg-black border border-purple-500 w-4 h-4 rounded-full mt-1.5" />
              <h4 className="text-lg font-bold text-white mb-1">DSA & Programming Training</h4>
              <p className="text-sm text-purple-400 mb-2">Lovely Professional University (LPU)</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Intensive training focused on advanced problem-solving, optimizing solutions, and mastering core Data Structures and Algorithms.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] bg-black border border-white/30 w-4 h-4 rounded-full mt-1.5" />
              <h4 className="text-lg font-bold text-white mb-1">2nd Runner-up</h4>
              <p className="text-sm text-gray-400 mb-2">Technical Quiz Competition</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Demonstrated strong theoretical computer science knowledge and rapid problem-solving skills against top peers.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] bg-black border border-white/30 w-4 h-4 rounded-full mt-1.5" />
              <h4 className="text-lg font-bold text-white mb-1">Event Volunteering</h4>
              <p className="text-sm text-gray-400 mb-2">University Events</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Organized and managed technical events, collaborating with teams to ensure smooth execution and high participant engagement.
              </p>
            </div>

          </div>
        </div>

        {/* Education */}
        <div>
          <div className="flex items-center gap-3 mb-6 md:mb-8 md:mt-0 mt-8">
            <BookOpen className="text-blue-400" size={28} />
            <h3 className="text-2xl font-semibold">Education</h3>
          </div>

          <div className="space-y-6">
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
                <GraduationCap size={100} />
              </div>
              
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-semibold tracking-wider uppercase mb-4">
                  Current
                </span>
                <h4 className="text-2xl font-bold text-white mb-2">B.Tech Computer Science</h4>
                <p className="text-lg text-gray-300 mb-6">Lovely Professional University (LPU)</p>
                
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">CGPA:</span>
                  <span className="font-mono font-bold text-white bg-white/10 px-2 py-1 rounded">7.40</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
                <Award size={100} />
              </div>
              
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/10 text-gray-300 border border-white/20 rounded-full text-xs font-semibold tracking-wider uppercase mb-4">
                  Completed
                </span>
                <h4 className="text-2xl font-bold text-white mb-2">Intermediate</h4>
                <p className="text-lg text-gray-300 mb-6">Lala Radhey Shyam Academy</p>
                
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Percentage:</span>
                  <span className="font-mono font-bold text-white bg-white/10 px-2 py-1 rounded">74</span>
                </div>
              </div>
            </div>
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
                <School size={100} />
              </div>
              
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/10 text-gray-300 border border-white/20 rounded-full text-xs font-semibold tracking-wider uppercase mb-4">
                  Completed
                </span>
                <h4 className="text-2xl font-bold text-white mb-2">Matriculation</h4>
                <p className="text-lg text-gray-300 mb-6">St. Mary's School</p>
                
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Percentage:</span>
                  <span className="font-mono font-bold text-white bg-white/10 px-2 py-1 rounded">72</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
