import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

const Github = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.2-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 3.8 5 4.2 5 4.2a5.5 5.5 0 0 0-.2 3.8A5.5 5.5 0 0 0 3.3 12c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
    <path d="M9 18c-4.5 1.6-5-2-7-2"></path>
  </svg>
);

const Linkedin = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Contact = () => {
  return (
    <section id="contact" className="py-20 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Ready to build something extraordinary? Drop me a message and let's discuss your next project.</p>
      </motion.div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8">
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 space-y-6"
        >
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-cyan-500/30 transition-colors">
            <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium">Email</p>
              <a href="mailto:razaque45664@gmail.com" className="text-white hover:text-cyan-400 transition-colors break-all">razaque45664@gmail.com</a>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-purple-500/30 transition-colors">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium">Phone</p>
              <a href="tel:+923000613277" className="text-white hover:text-purple-400 transition-colors">+92 300 0613277</a>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-white/20 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white shrink-0">
              <Github size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium">GitHub</p>
              <a href="https://github.com/AbdulRazaque110" target="_blank" rel="noreferrer" className="text-white hover:text-slate-300 transition-colors">AbdulRazaque110</a>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-blue-500/30 transition-colors">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
              <Linkedin size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium">LinkedIn</p>
              <a href="https://www.linkedin.com/in/abdul-razaque-474404240/" target="_blank" rel="noreferrer" className="text-white hover:text-blue-400 transition-colors">Abdul Razaque</a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="md:col-span-3 glass-panel p-8 rounded-3xl border border-white/10 relative overflow-hidden"
        >
          {/* Subtle gradient orb behind form */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] -z-10"></div>
          
          <form 
            action="https://formsubmit.co/razaque45664@gmail.com" 
            method="POST" 
            className="space-y-6"
          >
            {/* Hidden fields for FormSubmit configuration */}
            <input type="hidden" name="_subject" value="New Contact from Portfolio Website!" />
            <input type="hidden" name="_captcha" value="false" />
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Phone (Optional)</label>
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="+1 234 567 890"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Project Type</label>
                <select name="project_type" required className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all appearance-none [&>option]:bg-slate-900">
                  <option value="" disabled selected>Select a project type</option>
                  <option value="ai">AI Solution / Chatbot</option>
                  <option value="web">Web Development</option>
                  <option value="mobile">Mobile App</option>
                  <option value="consulting">Consulting</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Message</label>
              <textarea 
                name="message"
                required
                rows="4"
                placeholder="Tell me about your project..."
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-lg hover:glow transition-all duration-300 hover:shadow-cyan-500/25 active:scale-[0.98]"
            >
              Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
