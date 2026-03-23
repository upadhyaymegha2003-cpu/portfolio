import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import GirlAvatar from './GirlAvatar';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <div className="text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
          >
            Megha <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-300">
              Upadhyay
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl"
          >
            Electronics & Communication Engineering Student & AI/ML Enthusiast
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-start gap-6"
          >
            <a href="mailto:upadhyay.megha2003@gmail.com" className="p-4 bg-gray-900/80 backdrop-blur-sm border border-pink-500/20 rounded-full text-gray-300 hover:text-white hover:bg-pink-500 hover:border-pink-500 transition-all shadow-lg shadow-pink-500/10">
              <Mail size={26} />
            </a>
            <a href="https://www.linkedin.com/in/megha-upadhyay-7464a0313/" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-900/80 backdrop-blur-sm border border-pink-500/20 rounded-full text-gray-300 hover:text-white hover:bg-pink-500 hover:border-pink-500 transition-all shadow-lg shadow-pink-500/10">
              <Linkedin size={26} />
            </a>
            <a href="https://github.com/upadhyaymegha2003-cpu" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-900/80 backdrop-blur-sm border border-pink-500/20 rounded-full text-gray-300 hover:text-white hover:bg-pink-500 hover:border-pink-500 transition-all shadow-lg shadow-pink-500/10">
              <Github size={26} />
            </a>  
          </motion.div>
        </div>

        {/* Right Column: 3D Doll / Avatar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex justify-center items-center h-[400px] lg:h-[600px] drop-shadow-[0_0_30px_rgba(244,114,182,0.2)]"
        >
          <GirlAvatar />
        </motion.div>

      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-pink-500/50 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-pink-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}
