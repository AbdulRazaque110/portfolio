import { motion } from 'framer-motion';
import { Target, Lightbulb } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 scroll-mt-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Column */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-4">
            <span className="w-8 h-[2px] bg-cyan-500 rounded-full"></span>
            About Me
          </h2>
          
          <div className="space-y-4 text-slate-300 leading-relaxed font-light">
            <p>
              I am a Computer Science graduate from Sukkur IBA University with strong expertise in Artificial Intelligence, Machine Learning, and Full-Stack Web Development. I specialize in developing intelligent software solutions that solve real-world problems, including AI chatbots, automation systems, and scalable web applications.
            </p>
            <p>
              With experience as an AI/ML Intern at the Excise, Taxation & Narcotics Control Department Sindh, I have worked on government-level AI systems to improve citizen services and data accessibility. I combine technical skills with leadership experience as a Coordinator of the Computer Science Society.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                <Target size={20} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Mission</h3>
              <p className="text-sm text-slate-400">To build impactful AI-driven products that improve businesses and society.</p>
            </div>
            
            <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                <Lightbulb size={20} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Vision</h3>
              <p className="text-sm text-slate-400">To become an AI Engineer creating intelligent systems used worldwide.</p>
            </div>
          </div>
        </motion.div>

        {/* Graphic Column */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative h-full min-h-[400px] flex items-center justify-center"
        >
          {/* Abstract glowing shapes representing AI/Tech */}
          <div className="relative w-full max-w-sm aspect-square">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 rounded-full blur-[60px] animate-pulse"></div>
            <div className="absolute inset-4 glass-panel rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden">
               <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950 flex flex-col items-center justify-center gap-4 relative">
                  {/* Floating abstract code elements */}
                  <div className="absolute top-10 left-10 w-20 h-2 bg-slate-700/50 rounded animate-pulse"></div>
                  <div className="absolute top-16 left-10 w-32 h-2 bg-slate-700/30 rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                    <div className="absolute inset-4 border-2 border-purple-500/30 rounded-full animate-[spin_7s_linear_infinite_reverse]"></div>
                    <div className="absolute inset-8 glass rounded-full flex items-center justify-center glow text-cyan-400 font-mono text-xl font-bold">
                      AI
                    </div>
                  </div>

                  <div className="absolute bottom-16 right-10 w-24 h-2 bg-slate-700/50 rounded animate-pulse"></div>
                  <div className="absolute bottom-10 right-10 w-16 h-2 bg-slate-700/30 rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
               </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
