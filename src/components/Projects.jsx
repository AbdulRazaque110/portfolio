import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Github = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.2-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 3.8 5 4.2 5 4.2a5.5 5.5 0 0 0-.2 3.8A5.5 5.5 0 0 0 3.3 12c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
    <path d="M9 18c-4.5 1.6-5-2-7-2"></path>
  </svg>
);

const projects = [
  {
    title: "AI Chatbot System",
    description: "Automated customer support with modular intent recognition.",
    tech: ["Python", "OpenAI API", "NLP"],
    image: "bot",
    color: "from-cyan-500 to-blue-600"
  },
  {
    title: "Electricity Management System",
    description: "Calculates consumption and stores user data securely.",
    tech: ["Java", "MySQL", "GUI"],
    image: "energy",
    color: "from-amber-500 to-orange-600"
  },
  {
    title: "Full Stack Web Applications",
    description: "Dynamic business sites with modern dashboards and secure authentication.",
    tech: ["React.js", "Firebase Auth", "Tailwind CSS"],
    image: "web",
    color: "from-purple-500 to-pink-600"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-4">
            <span className="w-8 h-[2px] bg-cyan-500 rounded-full"></span>
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-xl">A selection of my recent work in Artificial Intelligence and web platforms.</p>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group flex flex-col relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(34,211,238,0.2)]"
          >
            {/* Project Image Placeholder */}
            <div className={`h-48 w-full bg-gradient-to-br ${project.color} relative overflow-hidden shrink-0`}>
              <div className="absolute inset-0 bg-slate-950/40 mix-blend-multiply group-hover:bg-slate-950/20 transition-colors duration-500"></div>
              {/* Decorative elements representing the project type */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity duration-500 group-hover:scale-110">
                 <div className="w-32 h-32 rounded-full border-4 border-white/20 border-dashed animate-[spin_20s_linear_infinite]"></div>
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-300 text-base mb-6 line-clamp-2">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="px-2.5 py-1 text-sm rounded bg-white/5 text-slate-200 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-slate-400 pt-4 border-t border-white/5 mt-auto">
                <button className="hover:text-white transition-colors flex items-center gap-2 text-sm">
                  <Github size={16} /> Code
                </button>
                <button className="hover:text-cyan-400 transition-colors flex items-center gap-2 text-sm ml-auto">
                  Live View <ExternalLink size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
