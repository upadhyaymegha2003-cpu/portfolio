import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

function TypewriterText({ text }: { text: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) => text.slice(0, latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, text.length, {
        type: "tween",
        duration: text.length * 0.02, // 0.02s per character
        ease: "linear",
      });
      return controls.stop;
    }
  }, [count, isInView, text.length]);

  return <motion.span ref={ref}>{displayText}</motion.span>;
}

export default function About() {
  const aboutText = "Penultimate-year Electronics and Communication Engineering student with a multidisciplinary grounding in core electronics, computational technologies, and AI/ML-driven intelligent systems. Combines strong analytical problem-solving with hands-on experience in embedded platforms, digital design, programming, and signal processing to translate theoretical concepts into scalable, real-world solutions. Passionate about architecting data-centric, impact-oriented technologies at the intersection of hardware and intelligent software.";

  return (
    <section className="py-20 px-6 max-w-5xl mx-auto relative z-10" id="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-[#050505]/60 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-pink-500/10 shadow-2xl shadow-pink-500/5"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 border-b border-pink-500/20 pb-4">About Me</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-12 min-h-[150px]">
          <TypewriterText text={aboutText} />
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            className="inline-block w-[2px] h-[1em] bg-pink-500 ml-1 align-middle"
          />
        </p>

        <h3 className="text-2xl font-semibold text-white mb-6">Education</h3>
        <div className="space-y-6">
          <div className="bg-[#050505]/80 backdrop-blur-lg border border-pink-500/10 p-6 rounded-2xl hover:-translate-y-2 hover:border-pink-500/40 hover:shadow-pink-500/20 transition-all duration-300 shadow-lg group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="flex justify-between items-start flex-wrap gap-4 mb-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1 overflow-hidden">
                  <img src="https://upload.wikimedia.org/wikipedia/en/c/c5/Vellore_Institute_of_Technology_seal_2017.svg" alt="VIT Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white group-hover:text-pink-400 transition-colors">Vellore Institute of Technology (VIT)</h4>
                  <p className="text-gray-400">B.Tech — Electronics and Communication Engineering</p>
                </div>
              </div>
              <span className="text-pink-400 bg-pink-400/10 px-4 py-1.5 rounded-full text-sm font-medium border border-pink-400/20">2023–2027</span>
            </div>
            <p className="text-pink-300 text-sm mb-4 font-medium">CGPA: 8.46/10</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              <strong className="text-gray-300">Coursework:</strong> VLSI, Microprocessors and Microcontrollers, Digital System Design, Digital Signal Processing, Analog Communication System, Computer Communications and Networks, Optical fiber.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            <div className="bg-[#050505]/80 backdrop-blur-lg border border-pink-500/10 p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-2 hover:border-pink-500/40 hover:shadow-pink-500/20 transition-all duration-300 shadow-lg group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-2 relative z-10">
                <img src="https://upload.wikimedia.org/wikipedia/en/9/95/CBSE_new_logo.svg" alt="CBSE Logo" className="w-full h-full object-contain" />
              </div>
              <div className="relative z-10">
                <h4 className="text-lg font-medium text-white mb-1 group-hover:text-pink-400 transition-colors">Senior Secondary (CBSE)</h4>
                <p className="text-pink-400 text-xl font-bold">94.8%</p>
              </div>
            </div>
            <div className="bg-[#050505]/80 backdrop-blur-lg border border-pink-500/10 p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-2 hover:border-pink-500/40 hover:shadow-pink-500/20 transition-all duration-300 shadow-lg group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-2 relative z-10">
                <img src="https://upload.wikimedia.org/wikipedia/en/9/95/CBSE_new_logo.svg" alt="CBSE Logo" className="w-full h-full object-contain" />
              </div>
              <div className="relative z-10">
                <h4 className="text-lg font-medium text-white mb-1 group-hover:text-pink-400 transition-colors">Higher Secondary (CBSE)</h4>
                <p className="text-pink-400 text-xl font-bold">88.8%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
