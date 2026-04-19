import { motion } from 'framer-motion';
import { CheckCircle2, Award } from 'lucide-react';

const reasons = [
  "AI + Web Dev Expertise",
  "Clean, Maintainable Code",
  "Business-Focused Solutions",
  "Modern UI/UX Design",
  "Highly Reliable",
  "Fast & Timely Delivery"
];

const certifications = [
  "Sindh Talent Hunt Scholarship",
  "DeepLearning.AI Certification",
  "Meta JavaScript specialization",
  "Google AI Essentials",
  "UC Davis Web Dev"
];

const Certifications = () => {
  return (
    <section className="py-20">
      <div className="grid md:grid-cols-2 gap-12">
        
        {/* Why Choose Me */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
            <span className="w-8 h-[2px] bg-cyan-500 rounded-full"></span>
            Why Choose Me
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 rounded-xl glass border border-white/5 hover:bg-white/5 transition-colors">
                <CheckCircle2 className="text-cyan-400 shrink-0" size={20} />
                <span className="text-slate-200 font-medium text-sm">{reason}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
            <span className="w-8 h-[2px] bg-purple-500 rounded-full"></span>
            Certifications
          </h2>

          <div className="space-y-4">
            {certifications.map((cert, idx) => (
              <div key={idx} className="group flex items-center justify-between p-5 rounded-2xl glass-panel border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <Award size={20} />
                  </div>
                  <span className="text-slate-200 font-medium">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Certifications;
