import { motion } from 'framer-motion';

const skills = [
  {
    category: "AI & ML",
    items: ["Machine Learning", "Computer Vision", "CNN Models", "NLP Chatbots", "Data Preprocessing", "Model Training", "AI Automation"],
    color: "from-cyan-500/20 to-blue-500/20",
    border: "border-cyan-500/30"
  },
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "Python", "Java"],
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30"
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI", "React Native"],
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30"
  },
  {
    category: "Backend & DB",
    items: ["Firebase", "MySQL", "REST APIs", "Authentication"],
    color: "from-emerald-500/20 to-cyan-500/20",
    border: "border-emerald-500/30"
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "API Integration", "Deployment"],
    color: "from-orange-500/20 to-red-500/20",
    border: "border-orange-500/30"
  }
];

const TechStack = () => {
  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Tools and technologies I use to build scalable, intelligent solutions.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className={`glass-panel p-6 rounded-2xl border ${skillGroup.border} hover:-translate-y-2 transition-transform duration-300`}
          >
            <div className={`w-full h-1 bg-gradient-to-r ${skillGroup.color} rounded-full mb-6`} />
            <h3 className="text-xl font-semibold mb-6 flex items-center text-white">
              {skillGroup.category}
            </h3>
            
            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((item) => (
                <span 
                  key={item} 
                  className="px-3.5 py-2 text-base rounded-md glass border border-white/5 text-slate-200 hover:text-white hover:border-white/20 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
