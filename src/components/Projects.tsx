import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "Real-Time ECG Data Analytics Dashboard",
    description: "Developed a real-time ECG data analytics platform by deploying PyTorch CNN anomaly detection with streaming visualization in a production-oriented workflow. Led code reviews, deployment planning, and stakeholder demos, delivering measurable impact on healthcare monitoring.",
    tags: ["PyTorch", "CNN", "Data Analytics", "Healthcare"],
    github: "#",
    
  },
  {
    title: "BookVerse",
    description: "Engineered a personalized recommendation system leveraging Cosine Similarity for accurate book matching, showcasing strong foundations in information retrieval and ML concepts. Deployed with a Flask backend and a simple HTML/CSS interface, enabling interactive book search and real-time recommendations.",
    tags: ["Flask", "HTML/CSS", "Machine Learning", "Cosine Similarity"],
    github: "https://github.com/upadhyaymegha2003-cpu/BookVerse-main",
  
  },
  {
    title: "Adaptive Diagnostic Engine",
    description: "Built a full-stack adaptive testing application using Next.js, Flask, and MongoDB, enabling real-time ability score tracking and personalized dashboards for student performance. Integrated Google Gemini API to deliver AI-generated explanations and study plans, enhancing learning outcomes.",
    tags: ["Next.js", "Flask", "MongoDB", "Google Gemini API"],
    github: "https://github.com/upadhyaymegha2003-cpu/adaptive-diagnostic-engine",
    
  }
];

export default function Projects() {
  return (
    <section className="relative z-10 py-24" id="projects">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-12 border-b border-pink-500/20 pb-4"
        >
          Projects
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#050505]/80 backdrop-blur-lg border border-pink-500/10 p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:border-pink-500/40 hover:shadow-pink-500/20 transition-all duration-300 group flex flex-col relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <h3 className="text-2xl font-bold text-white group-hover:text-pink-400 transition-colors">{project.title}</h3>
                <div className="flex gap-3 text-gray-400">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors cursor-pointer p-1">
                    <Github size={22} />
                  </a>
                 
                </div>
              </div>
              <p className="text-gray-300 text-base leading-relaxed mb-8 flex-grow relative z-10">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                {project.tags.map((tag: string, i: number) => (
                  <span key={i} className="text-xs font-medium text-pink-300 bg-pink-500/10 px-3 py-1.5 rounded-full border border-pink-500/20">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
