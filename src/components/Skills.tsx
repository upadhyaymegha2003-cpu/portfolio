import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "JAVA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "MATLAB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg" },
      { name: "Verilog", icon: null },
      { name: "Embedded C", icon: null }
    ]
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "Scikit-learn", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
      { name: "HuggingFace", icon: null },
      { name: "LLM pipelines", icon: null }
    ]
  },
  {
    title: "AI/ML Concepts",
    skills: [
      { name: "Deep Learning", icon: null },
      { name: "CNN", icon: null },
      { name: "Transformers", icon: null },
      { name: "Model Evaluation", icon: null },
      { name: "Data Preprocessing", icon: null }
    ]
  },
  {
    title: "Concepts",
    skills: [
      { name: "Probability Theory", icon: null },
      { name: "Linear Algebra", icon: null },
      { name: "Statistical Inference", icon: null },
      { name: "Data Normalization", icon: null },
      { name: "Optimization", icon: null }
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Jupyter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Multisim", icon: null },
      { name: "Quartus", icon: null }
    ]
  },
  {
    title: "Data Management & Cloud",
    skills: [
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "Amazon Web Service", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Power BI", icon: null },
      { name: "Tableau", icon: null },
      { name: "NoSQL", icon: null }
    ]
  }
];

export default function Skills() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto relative z-10" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 border-b border-pink-500/20 pb-4">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              style={{ transformStyle: "preserve-3d" }}
              className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 p-6 rounded-2xl hover:border-pink-500/50 transition-colors shadow-xl"
            >
              <h3 className="text-xl font-semibold text-pink-400 mb-6" style={{ transform: "translateZ(20px)" }}>{category.title}</h3>
              <div className="flex flex-wrap gap-3" style={{ transform: "translateZ(30px)" }}>
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[#050505] border border-gray-800 px-3 py-2 rounded-lg hover:border-pink-500/50 transition-colors">
                    {skill.icon && <img src={skill.icon} alt={skill.name} className="w-5 h-5 object-contain" />}
                    <span className="text-sm text-gray-300 font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
