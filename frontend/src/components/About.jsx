import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Cpu, Award, GraduationCap, CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    {
      title: "RTL Design & Verification",
      desc: "Experienced in designing parameterized hardware modules, FSMs, synchronous FIFOs, and pipelined ALUs in Verilog.",
      icon: Cpu
    },
    {
      title: "FPGA Prototyping",
      desc: "Hands-on implementation on Artix-7 FPGA using Xilinx Vivado for synthesis, timing analysis, and AXI-Lite bus communication.",
      icon: BookOpen
    },
    {
      title: "AI Hardware Research",
      desc: "Exploring Spiking Neural Network (SNN) computing architectures and energy-efficient neuromorphic systems.",
      icon: Award
    },
    {
      title: "Academic Excellence",
      desc: "Pursuing B.Tech in Electronics and Communication Engineering at RGUKT Basar with a strong 8.46 CGPA.",
      icon: GraduationCap
    }
  ];

  return (
    <section id="about" data-testid="about-section" className="py-24 bg-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase mb-4">
            About Me
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Engineering High-Performance Digital Systems
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Dedicated ECE undergraduate bridging silicon RTL design with future AI hardware computing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#1E293B]/80 border border-slate-700/70 p-8 rounded-3xl shadow-xl backdrop-blur-sm space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-100">
              Passionate Hardware & RTL Design Enthusiast
            </h3>
            
            <p className="text-slate-300 leading-relaxed">
              I am <span className="text-cyan-400 font-semibold">Pravalika Vemula</span>, a motivated Electronics and Communication Engineering undergraduate at RGUKT Basar. My core expertise lies in crafting robust RTL descriptions in Verilog and SystemVerilog, verifying edge cases with Icarus Verilog and GTKWave, and synthesizing high-performance hardware onto Xilinx Artix-7 FPGAs.
            </p>

            <p className="text-slate-300 leading-relaxed">
              Beyond traditional digital design, I am deeply fascinated by <span className="text-purple-400 font-semibold">AI Hardware Acceleration</span> and Spiking Neural Networks (SNN). My recent project highlights include designing an AXI-Lite register-mapped communication bridge integrating UART, SPI, and I2C protocols.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/60 font-mono text-xs">
              <div>
                <span className="text-slate-400 block">Degree:</span>
                <span className="text-slate-200 font-semibold">B.Tech ECE (2023-2027)</span>
              </div>
              <div>
                <span className="text-slate-400 block">Institution:</span>
                <span className="text-slate-200 font-semibold">RGUKT Basar, Nirmal</span>
              </div>
              <div>
                <span className="text-slate-400 block">Email:</span>
                <span className="text-cyan-400">vemulapravalikasrinivas@gmail.com</span>
              </div>
              <div>
                <span className="text-slate-400 block">Location:</span>
                <span className="text-slate-200 font-semibold">India</span>
              </div>
            </div>
          </motion.div>

          {/* Right Grid of Highlights */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#1E293B]/60 border border-slate-800 p-6 rounded-2xl hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-100 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}