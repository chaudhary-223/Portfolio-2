import React from 'react';
import { Github, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/80 backdrop-blur-md pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        
        <a href="#" className="text-2xl font-semibold tracking-tight text-white mb-6 transition-opacity hover:opacity-80">
      U<span className="text-blue-500">C</span>.
        </a>

        <div className="flex gap-6 mb-10">
          <a href="https://github.com/chaudhary-223" className="p-3 bg-white/5 rounded-full border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-all" aria-label="Github">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/upendar-chaudhary" className="p-3 bg-white/5 rounded-full border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-all" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          {/* <a href="#" className="p-3 bg-white/5 rounded-full border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-all" aria-label="Twitter">
            <Twitter size={20}/>
          </a> */}

          {/* X (Twitter) */}
          {/* <a href="#" className="p-3 bg-white/5 rounded-full border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-all" aria-label="X (Twitter)">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="#" className="p-3 bg-white/5 rounded-full border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-all" aria-label="Instagram">
            <Instagram size={20} />
          </a> */}
        </div>

        <p className="text-muted-foreground text-sm text-center">
          &copy; {currentYear} Upendar Chaudhary. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
