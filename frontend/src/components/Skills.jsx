import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Cpu, Terminal, HardDrive, Activity, Clock, Zap, Brain, Layers } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/api/skills`)
      .then((res) => setSkills(res.data))
      .catch((err) => console.error("Error fetching skills:", err));
  }, []);

  const categories = ["All", "Hardware Design", "Tools", "Programming", "Concepts"];

  const filteredSkills =
    activeTab === "All"
      ? skills
      : skills.filter((s) => s.category.toLowerCase().includes(activeTab.toLowerCase()));

  const getIcon = (iconName) => {
    switch (iconName) {
      case "Cpu":
        return <Cpu className="w-5 h-5 text-blue-400" />;
      case "Workflow":
        return <Layers className="w-5 h-5 text-purple-400" />;
      case "HardDrive":
        return <HardDrive className="w-5 h-5 text-cyan-400" />;
      case "Activity":
        return <Activity className="w-5 h-5 text-green-400" />;
      case "Terminal":
        return <Terminal className="w-5 h-5 text-yellow-400" />;
      case "Clock":
        return <Clock className="w-5 h-5 text-indigo-400" />;
      case "Zap":
        return <Zap className="w-5 h-5 text-amber-400" />;
      case "Brain":
        return <Brain className="w-5 h-5 text-rose-400" />;
      default:
        return <Cpu className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="skills" data-testid="skills-section" className="py-24 bg-[#111827] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase mb-4">
            Technical Expertise
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Skills & Hardware Toolchain
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Professional proficiency across RTL design, FPGA synthesis, EDA tools, and computer architecture concepts.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`skill-tab-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === cat
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
                  : "bg-[#1E293B] text-slate-300 hover:bg-slate-800 border border-slate-700/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.id || skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              data-testid={`skill-card-${skill.name.toLowerCase().replace(/[\s/]+/g, '-')}`}
              className="bg-[#1E293B]/70 border border-slate-700/60 p-6 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 group shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 group-hover:scale-110 transition-transform">
                    {getIcon(skill.icon)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-100">{skill.name}</h4>
                    <span className="text-xs font-mono text-slate-400">{skill.category}</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-400">{skill.proficiency}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}