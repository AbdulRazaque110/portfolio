const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 mt-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <div className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            AR<span className="text-slate-100">.</span>
          </div>
          <p className="text-slate-400 text-sm">
            © 2026 Abdul Razaque. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-400">
          <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
