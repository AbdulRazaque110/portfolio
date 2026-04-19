import { motion } from 'framer-motion';
import { Briefcase, Code, Users } from 'lucide-react';

const experiences = [
  {
    role: "AI/ML Intern",
    company: "Excise, Taxation & Narcotics Control Department — Sindh",
    icon: <Briefcase className="text-cyan-400" size={24} />,
    description: "Developed public service AI chatbot, integrated databases, improved data accessibility, optimized workflows."
  },
  {
    role: "Freelance Frontend Developer",
    company: "Remote",
    icon: <Code className="text-purple-400" size={24} />,
    description: "Built responsive React/Next.js sites, converted client ideas to digital platforms, improved UX."
  },
  {
    role: "Coordinator",
    company: "Computer Science Society, Sukkur IBA University",
    icon: <Users className="text-blue-400" size={24} />,
    description: "Organized technical workshops, managed teams."
  }
];

const Experience = () => {
  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-4">
          <span className="w-8 h-[2px] bg-purple-500 rounded-full"></span>
          Experience
        </h2>
      </motion.div>

      <div className="relative pl-8 md:pl-0">
        {/* Timeline Line */ }
        <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 md:-translate-x-1/2 rounded-full overflow-hidden">
          <div className="w-full h-1/2 bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent"></div>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col md:flex-row items-start ${
                idx % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-[-40px] md:left-1/2 md:-translate-x-1/2 w-12 h-12 rounded-full glass border-2 border-slate-800 bg-slate-900 flex items-center justify-center z-10 glow">
                {exp.icon}
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pl-16' : 'md:pr-16'} pl-8 md:pl-0`}>
                <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500/50 group-hover:bg-cyan-400 transition-colors"></div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                    {exp.role}
                  </h3>
                  <h4 className="text-base font-medium text-purple-400 mb-4">
                    {exp.company}
                  </h4>
                  <p className="text-slate-300 text-base leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
