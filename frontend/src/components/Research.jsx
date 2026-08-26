import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Brain, Cpu, Zap, Activity } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Research() {
  const [researchItems, setResearchItems] = useState([]);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/api/research`)
      .then((res) => setResearchItems(res.data))
      .catch((err) => console.error("Error fetching research:", err));
  }, []);

  return (
    <section id="research" data-testid="research-section" className="py-24 bg-[#111827] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase mb-4">
            AI Hardware Research
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Neuromorphic & SNN Computing
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Exploring spiking neural network architectures, probabilistic p-bit processing, and energy-efficient hardware acceleration.
          </p>
        </div>

        {/* Timeline UI */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-32 space-y-12">
          {researchItems.map((item, idx) => (
            <motion.div
              key={item.id || item.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              data-testid={`research-card-${idx}`}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center border-4 border-[#111827] shadow-lg group-hover:scale-125 transition-transform">
                <Brain className="w-3.5 h-3.5 text-white" />
              </div>

              {/* Date pill for desktop */}
              <div className="hidden md:block absolute -left-36 top-2 text-xs font-mono font-bold text-cyan-400 text-right w-24">
                {item.date}
              </div>

              <div className="bg-[#1E293B]/80 border border-slate-700/70 p-6 sm:p-8 rounded-3xl shadow-xl hover:border-blue-500/50 transition-all">
                <div className="md:hidden text-xs font-mono font-bold text-cyan-400 mb-2">
                  {item.date}
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-purple-500/10 border border-purple-500/20 text-purple-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-1">
                  {item.title}
                </h3>
                <h4 className="text-sm font-mono text-cyan-400 mb-4">
                  {item.subtitle}
                </h4>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}