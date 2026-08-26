import React from "react";
import { Cpu, Github, Linkedin, Mail, Phone, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-[#0b1120] border-t border-slate-800 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg">
              <Cpu className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <span className="text-lg font-bold text-slate-100">Pravalika Vemula</span>
              <div className="text-xs text-cyan-400 font-mono">RTL Design Engineer | FPGA Developer</div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/vemulapravalikasrinivas-bot"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-github"
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-linkedin"
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:vemulapravalikasrinivas@gmail.com"
              data-testid="footer-email"
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="tel:+918790191559"
              data-testid="footer-phone"
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <p>© {new Date().getFullYear()} Pravalika Vemula. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React & Tailwind for High-Performance Hardware <Heart className="w-3.5 h-3.5 text-red-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
}