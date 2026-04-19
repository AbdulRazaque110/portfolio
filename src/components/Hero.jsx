import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-[85vh] flex flex-col items-center justify-center text-center relative pt-20">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 text-xs font-medium text-cyan-400 mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
        Available for new opportunities
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight"
      >
        AI Developer <span className="text-slate-500 font-light">|</span> <br className="md:hidden" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          Full Stack Engineer
        </span>
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-xl md:text-2xl text-slate-300 max-w-3xl mb-8 leading-relaxed font-light"
      >
        I design and develop AI-powered applications, scalable web platforms, and modern business solutions using cutting-edge technologies.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-lg text-slate-300 max-w-2xl mb-12"
      >
        Hi, I'm <strong className="text-slate-200 font-medium">Abdul Razaque</strong>, a Computer Science graduate and AI developer passionate about building real-world solutions using Artificial Intelligence, Web Technologies, and Automation systems.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <a 
          href="#projects" 
          className="group flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500 text-slate-950 font-semibold hover:glow transition-all duration-300 hover:-translate-y-1"
        >
          View Projects
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
        
        <a 
          href="#contact" 
          className="px-6 py-3 rounded-full glass border border-white/10 text-white font-medium hover:bg-white/5 transition-all duration-300 hover:-translate-y-1"
        >
          Hire Me
        </a>
        
        <a 
          href="/resume.pdf" 
          target="_blank"
          className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-700 text-slate-300 font-medium hover:border-slate-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
        >
          <Download size={18} />
          Download Resume
        </a>

        <a 
          href="#contact" 
          className="flex items-center gap-2 px-6 py-3 text-slate-400 font-medium hover:text-cyan-400 transition-colors"
        >
          <Mail size={18} />
          Contact Me
        </a>
      </motion.div>

    </section>
  );
};

export default Hero;
