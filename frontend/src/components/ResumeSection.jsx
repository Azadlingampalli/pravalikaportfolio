import React from "react";
import { motion } from "framer-motion";
import { Download, FileText, CheckCircle2, ExternalLink } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function ResumeSection() {
  const resumeDownloadUrl = `${BACKEND_URL}/api/uploads/Pravalika_Vemula_AMD_Resume.pdf`;

  return (
    <section id="resume" data-testid="resume-section" className="py-24 bg-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase mb-4">
            Curriculum Vitae
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Resume Preview & Download
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Review Pravalika Vemula's professional AMD / RTL / FPGA hardware resume and download the official PDF.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-[#1E293B]/90 border border-slate-700 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-700">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 shrink-0">
                <FileText className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-100">Pravalika_Vemula_AMD_Resume.pdf</h3>
                <p className="text-sm font-mono text-cyan-400 mt-1">RTL Design Engineer | FPGA Developer | ECE Undergraduate</p>
              </div>
            </div>

            <a
              href={resumeDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="resume-download-btn"
              className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 shrink-0"
            >
              <Download className="w-4 h-4" /> Download Official Resume
            </a>
          </div>

          <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[#0F172A] border border-slate-800 p-5 rounded-2xl">
              <div className="text-cyan-400 font-bold mb-1">Hardware & RTL</div>
              <p className="text-xs text-slate-400 leading-relaxed">Verilog HDL, SystemVerilog, FSM, FIFO, ALU, Pipelined Architectures.</p>
            </div>
            <div className="bg-[#0F172A] border border-slate-800 p-5 rounded-2xl">
              <div className="text-blue-400 font-bold mb-1">FPGA & EDA</div>
              <p className="text-xs text-slate-400 leading-relaxed">Xilinx Vivado, Artix-7, Icarus Verilog, GTKWave, AXI-Lite Protocols.</p>
            </div>
            <div className="bg-[#0F172A] border border-slate-800 p-5 rounded-2xl">
              <div className="text-purple-400 font-bold mb-1">Programming</div>
              <p className="text-xs text-slate-400 leading-relaxed">C Programming, Python Scripting, TCL Automation, Static Timing Analysis.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}