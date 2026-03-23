import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 border-b border-gray-800 pb-4">Get in Touch</h2>
        <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-xl text-center">
          <p className="text-xl text-gray-300 mb-8">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
            <a href="mailto:upadhyay.megha2003@gmail.com" className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors">
              <Mail size={24} />
              <span>upadhyay.megha2003@gmail.com</span>
            </a>
            <a href="tel:+919982992848" className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors">
              <Phone size={24} />
              <span>+91-9982992848</span>
            </a>
          </div>
          <div className="flex justify-center gap-6">
            <a href="https://linkedin.com/in/megha-upadhyay-7464a0313/" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full text-gray-300 hover:text-white hover:bg-pink-600 transition-all">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/upadhyaymegha2003-cpu" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full text-gray-300 hover:text-white hover:bg-pink-600 transition-all">
              <Github size={24} />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
