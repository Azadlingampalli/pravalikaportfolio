import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Terminal, Cpu, Sparkles, Award, Layers } from "lucide-react";

export default function Hero() {
  const roles = [
    "RTL Design Engineer",
    "FPGA Developer",
    "Computer Architecture Enthusiast",
    "AI Hardware Researcher"
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    let timer;

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(150);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          fullText.substring(0, currentText.length + (isDeleting ? -1 : 1))
        );
        setTypingSpeed(isDeleting ? 75 : 150);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#0F172A]"
    >
      {/* Background glow effects & grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-xs font-mono text-cyan-300 tracking-wide uppercase">
                AMD & FPGA Hardware Enthusiast
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-100 tracking-tight leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400">Pravalika Vemula</span>
            </h1>

            <div className="text-xl sm:text-2xl font-mono text-slate-300 h-10 flex items-center justify-center lg:justify-start gap-2">
              <Terminal className="w-5 h-5 text-blue-400" />
              <span>&gt;</span>
              <span className="text-cyan-400 font-semibold">{currentText}</span>
              <span className="animate-pulse w-2.5 h-6 bg-cyan-400 inline-block" />
            </div>

            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Motivated ECE undergraduate specializing in RTL design, FPGA-based communication architectures (AXI-Lite, UART/SPI/I2C), parameterized verification, and Spiking Neural Network (SNN) hardware acceleration.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                data-testid="hero-view-projects-btn"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#resume"
                data-testid="hero-download-resume-btn"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 shadow-lg flex items-center gap-2 transition-all hover:text-white"
              >
                <Download className="w-4 h-4 text-cyan-400" /> Download Resume
              </a>
              <a
                href="#contact"
                data-testid="hero-contact-btn"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-transparent hover:bg-slate-800/40 border border-slate-700/40 transition-all"
              >
                Contact Me
              </a>
            </div>

            {/* Key stats banner */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0">
              <div className="bg-[#1E293B]/50 border border-slate-800 p-3 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-cyan-400 font-mono">8.46</div>
                <div className="text-xs text-slate-400">B.Tech CGPA (ECE)</div>
              </div>
              <div className="bg-[#1E293B]/50 border border-slate-800 p-3 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-blue-400 font-mono">10+</div>
                <div className="text-xs text-slate-400">RTL & FPGA Projects</div>
              </div>
              <div className="bg-[#1E293B]/50 border border-slate-800 p-3 rounded-xl backdrop-blur-sm">
                <div className="text-2xl font-bold text-purple-400 font-mono">5+</div>
                <div className="text-xs text-slate-400">VLSI Certifications</div>
              </div>
            </div>

          </motion.div>

          {/* Right Column - Hardware / Avatar Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative background glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 rounded-3xl blur-xl opacity-40 animate-pulse" />
              
              <div className="relative bg-[#1E293B]/90 border border-slate-700/80 rounded-3xl p-6 shadow-2xl backdrop-blur-xl">
                {/* Top header bar */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-700/60 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-cyan-400">pravalika</span>
                </div>

                {/* Avatar & Info */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4 group">
                    <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-500" />
                    {/*<img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600"
                      alt="Pravalika Vemula"
                      className="relative w-36 h-36 object-cover rounded-2xl border-2 border-slate-700 shadow-xl"
                    />*/}
                    <img
                      src="https://pravalikaportfolio-1.onrender.com/api/uploads/profile.jpg"
                      alt="Pravalika Vemula"
                      className="relative w-36 h-36 object-cover rounded-2xl border-2 border-slate-700 shadow-xl"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-slate-100">Pravalika Vemula</h3>
                  <p className="text-sm text-cyan-400 font-mono mt-1">RGUKT Basar (ECE)</p>

                  <div className="w-full mt-6 bg-[#0F172A]/80 border border-slate-800 rounded-xl p-4 text-left font-mono text-xs text-slate-300 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500"># Primary Focus:</span>
                      <span className="text-purple-400">RTL & FPGA</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500"># Core HDL:</span>
                      <span className="text-cyan-400">Verilog / SystemVerilog</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500"># Research:</span>
                      <span className="text-blue-400">Spiking Neural Networks</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500"># Status:</span>
                      <span className="text-green-400">Seeking Opportunities</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
