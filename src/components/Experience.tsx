import { motion } from 'framer-motion';

const experiences = [
  {
    title: "ML Research Intern",
    company: "IIT Indore",
    description: [
      "AI-Driven ECG Clinical Report Generation — BioGPT, FLAN-T5, PTB-XL, PyTorch, Gradio.",
      "Built and fine-tuned a complete end-to-end ML pipeline on the PTB-XL dataset, including preprocessing, model training, and structured evaluation.",
      "Achieved 79 percent semantic similarity, evaluated using BLEU and ROUGE for clinical and linguistic accuracy.",
      "Deployed a real-time Gradio interface for dual clinician- and patient-friendly report generation."
    ]
  },
  {
    title: "VLSI Design Intern",
    company: "Maven Silicon",
    description: [
      "Executed RTL-to-GDSII ASIC flow for SPI using Yosys and Qflow with timing closure and DRC/LVS-clean results.",
      "Achieved DRC/LVS-clean layout with timing closure, validating open-source EDA for production-grade physical design."
    ]
  }
];

export default function Experience() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto relative z-10" id="experience">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 border-b border-pink-500/20 pb-4">Experience</h2>
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-pink-500/30 before:to-transparent">
          {experiences.map((exp, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#050505] bg-pink-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              
              {/* Content Card */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-gray-900/80 backdrop-blur-sm border border-gray-800 p-6 rounded-2xl hover:border-pink-500/50 transition-colors shadow-xl"
              >
                <h3 className="text-2xl font-semibold text-white mb-1">{exp.title}</h3>
                <h4 className="text-lg text-pink-400 mb-4 font-medium">{exp.company}</h4>
                <ul className="list-none space-y-3 text-gray-300">
                  {exp.description.map((item, i) => (
                    <li key={i} className="relative pl-5 leading-relaxed text-sm">
                      <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-pink-500/50 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
