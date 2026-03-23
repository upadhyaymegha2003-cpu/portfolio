/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Canvas3D from './components/Canvas3D';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 font-sans selection:bg-pink-500/30 relative">
      <Canvas3D />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Publications />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="relative z-10 py-8 text-center text-gray-500 text-sm border-t border-gray-900 bg-[#050505]/80 backdrop-blur-sm">
        <p>© {new Date().getFullYear()} Megha Upadhyay. All rights reserved.</p>
      </footer>
    </div>
  );
}
