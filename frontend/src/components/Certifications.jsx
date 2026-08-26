import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Award, ShieldCheck, ExternalLink } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Certifications() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/api/certifications`)
      .then((res) => setCerts(res.data))
      .catch((err) => console.error("Error fetching certifications:", err));
  }, []);

  return (
    <section id="certifications" data-testid="certifications-section" className="py-24 bg-[#111827] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase mb-4">
            Professional Credentials
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Certifications & Workshops
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Validated knowledge in Digital Electronic Circuits, VLSI Design, FIFO Architecture, and TCL EDA automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.id || cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              data-testid={`certification-card-${idx}`}
              className="bg-[#1E293B]/80 border border-slate-700/70 p-6 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h3>

                <p className="text-sm font-semibold text-purple-400">{cert.issuer}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-700/60 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Credential ID:</span>
                <span className="text-slate-200">{cert.credentialId || "Verified"}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}