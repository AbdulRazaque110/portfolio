import { motion } from 'framer-motion';
import { Bot, Globe, Smartphone, Lightbulb } from 'lucide-react';

const services = [
  {
    title: "AI Solutions",
    description: "Chatbots, Automation, Data Intelligence, and NLP applications designed to streamline business operations.",
    icon: <Bot size={32} className="text-cyan-400" />,
    className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-cyan-950/40 to-slate-900/40"
  },
  {
    title: "Web Development",
    description: "High-performance Business Sites, Startups, SaaS platforms, and Portfolios using modern frameworks.",
    icon: <Globe size={28} className="text-purple-400" />,
    className: "bg-slate-900/40"
  },
  {
    title: "Mobile Development",
    description: "React Native solutions for robust Cross-Platform mobile applications.",
    icon: <Smartphone size={28} className="text-blue-400" />,
    className: "bg-slate-900/40"
  },
  {
    title: "Consulting",
    description: "Startup Tech advising, System Architecture planning, and Digital Transformation strategies.",
    icon: <Lightbulb size={28} className="text-amber-400" />,
    className: "md:col-span-2 bg-gradient-to-r from-slate-900/40 to-purple-950/20"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Business Consulting & Services</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Delivering end-to-end intelligent solutions to transform your digital presence.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`glass-panel border border-white/5 rounded-3xl p-8 hover:border-white/20 transition-all duration-300 group flex flex-col justify-between min-h-[250px] ${service.className}`}
          >
            <div className="mb-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
            </div>
            <p className="text-slate-300 text-base leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
