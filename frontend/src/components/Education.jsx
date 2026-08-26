import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { GraduationCap, Calendar, Award } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Education() {
  const [educationList, setEducationList] = useState([]);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/api/education`)
      .then((res) => setEducationList(res.data))
      .catch((err) => console.error("Error fetching education:", err));
  }, []);

  return (
    <section id="education" data-testid="education-section" className="py-24 bg-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase mb-4">
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Education & Qualifications
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Rigorous engineering education rooted in electronics, communication, and digital design.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.id || edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              data-testid={`education-card-${idx}`}
              className="bg-[#1E293B]/80 border border-slate-700/70 p-6 sm:p-8 rounded-3xl shadow-xl hover:border-cyan-500/50 transition-all flex flex-col md:flex-row gap-6 items-start justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    <Calendar className="w-3.5 h-3.5" /> {edu.period}
                  </span>
                  <h3 className="text-xl font-bold text-slate-100">{edu.degree}</h3>
                  <p className="text-sm font-semibold text-purple-400">{edu.institution}</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{edu.description}</p>
                </div>
              </div>

              <div className="bg-[#0F172A] border border-slate-700 px-4 py-2.5 rounded-xl shrink-0 text-center">
                <span className="text-xs text-slate-400 block font-mono">Performance</span>
                <span className="text-lg font-bold text-cyan-400 font-mono">{edu.score}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}