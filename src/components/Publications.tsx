import { motion } from 'framer-motion';

const publications = [
  {
    title: "AI-Enhanced Multi-Robot Swarm Coordination",
    details: [
      "Collaborated within a cross-functional research team using ROS2 for multi-agent coordination and developed Python-based data processing modules for navigation workflows.",
      "Delivered technical progress presentations to senior researchers in a milestone-driven, quality-focused development environment.",
      "Submitted research manuscript to ICSCCT 2026."
    ]
  },
  {
    title: "Fundus image based diabetic retinopathy detection",
    details: [
      "Designed a deep learning pipeline for early Diabetic Retinopathy detection using a custom CNN and Vision Transformer (ViT), with preprocessing and augmentation to improve generalization and mitigate class imbalance.",
      "Conducted comparative performance analysis across multiple DL architectures using accuracy, precision, recall, F1-score, and AUC; research manuscript in preparation for NEIex 2026."
    ]
  }
];

export default function Publications() {
  return (
    <section className="relative z-10 py-24" id="publications">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-12 border-b border-pink-500/20 pb-4"
        >
          Publications
        </motion.h2>
        
        <div className="flex flex-col gap-8">
          {publications.map((pub, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#050505]/80 backdrop-blur-lg border border-pink-500/10 p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:border-pink-500/40 hover:shadow-pink-500/20 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <h3 className="text-2xl font-bold text-pink-400 mb-6 group-hover:text-pink-300 transition-colors relative z-10">{pub.title}</h3>
              <ul className="list-none space-y-4 text-gray-300 relative z-10">
                {pub.details.map((detail: string, i: number) => (
                  <li key={i} className="relative pl-6 leading-relaxed text-lg">
                    <span className="absolute left-0 top-3 w-2 h-2 bg-pink-500 rounded-full group-hover:scale-125 transition-transform" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
