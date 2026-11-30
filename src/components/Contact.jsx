import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import Button from './Button';
import { Mail, Send, MapPin, Download, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [result, setResult] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "572cc5f0-cfdc-4a95-85d2-a4e77c32e29d");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        setResult("");
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      setResult("Network error. Please try again.");
    }
  };

  return (
    <SectionWrapper id="contact">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Contact Info */}
        <div className="w-full lg:w-1/2 space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Let's Connect</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 glass-panel rounded-xl">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <Mail className="text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Email Me At</p>
                <a href="mailto:upenderchaudharydh23@gmail.com" className="text-lg font-semibold hover:text-blue-400 transition-colors">
                  upenderchaudharydh23@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 glass-panel rounded-xl">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <MapPin className="text-green-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Location</p>
                <p className="text-lg font-semibold">India</p>
              </div>
            </div>

            <a href="/Upender_Chaudhary_Resume.pdf" 
              download="Upender_Chaudhary_Resume.pdf"
              className="flex items-center gap-4 p-4 glass-panel rounded-xl hover:bg-white/2 active:bg-white/5 active:scale-[0.98] transition-all duration-300 backdrop-blur-2xl border border-white/10 rounded-lg shadow-[0_8px_32px_rgba(255,255,255,0.05)] cursor-pointer group mt-2">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10 text-white group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                <Download size={24} />
              </div>
              <span className="text-lg font-semibold">Download Resume</span>
            </a>
          </div>
        </div>

        {/* Minimal Contact Form */}
        <div className="w-full lg:w-1/2">
          {isSubmitted ? (
            <div className="glass-panel p-10 py-16 rounded-2xl flex flex-col items-center justify-center text-center space-y-6 h-full min-h-[460px]">
              <div className="p-5 bg-green-500/10 rounded-full border border-green-500/20 text-green-400 mb-2">
                <CheckCircle size={56} />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-white">Thank You!</h3>
                <p className="text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Your message was sent successfully. I'll get back to you as soon as I can!
                </p>
              </div>
              <Button variant="secondary" onClick={() => setIsSubmitted(false)} className="mt-4 px-8">
                Send Another Message
              </Button>
            </div>
          ) : (
            <form className="glass-panel p-8 rounded-2xl space-y-6" onSubmit={onSubmit}>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  required
                  placeholder="your name"
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-gray-600"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  required
                  placeholder="your mail I'd"
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-gray-600"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows="4" 
                  placeholder="How can I help you?"
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-gray-600 resize-none"
                ></textarea>
              </div>
              
              <Button variant="primary" className="w-full h-12" type="submit" disabled={result === "Sending..."}>
                {result === "Sending..." ? "Sending..." : (
                  <>Send Message <Send size={18} /></>
                )}
              </Button>
              
              {result && result !== "Sending..." && (
                <p className="text-center text-sm font-medium mt-4 text-red-400">
                  {result}
                </p>
              )}
            </form>
          )}
        </div>

      </div>
    </SectionWrapper>
  );
};

export default Contact;
