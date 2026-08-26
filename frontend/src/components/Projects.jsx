import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { Github, ExternalLink, Code, Cpu, Layers, Sparkles, X, CheckCircle2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/api/projects`)
      .then((res) => setProjects(res.data))
      .catch((err) => console.error("Error fetching projects:", err));
  }, []);

  const featuredProject = projects.find((p) => p.featured) || projects[0];
  const gridProjects = projects.filter((p) => p.id !== featuredProject?.id);

  return (
    <section id="projects" data-testid="projects-section" className="py-24 bg-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase mb-4">
            Engineering Portfolios
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Featured Projects & RTL Systems
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Explore advanced FPGA communication bridges, parameterized multipliers, pipelined ALUs, and verification testbenches.
          </p>
        </div>

        {/* Featured Project Card */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-testid="featured-project-card"
            className="bg-gradient-to-br from-[#1E293B] to-[#111827] border-2 border-blue-500/40 rounded-3xl overflow-hidden shadow-2xl mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 relative h-72 lg:h-full min-h-[320px] overflow-hidden group">
              <img
                src={featuredProject.imageUrl}
                alt={featuredProject.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent lg:hidden" />
              <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-mono font-bold px-3 py-1 rounded-full shadow-lg">
                ★ Featured RTL Project
              </div>
            </div>

            <div className="lg:col-span-6 p-8 lg:p-12 space-y-6">
              <div className="flex flex-wrap gap-2">
                {featuredProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-blue-500/10 border border-blue-500/20 text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-100">
                {featuredProject.title}
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {featuredProject.description}
              </p>

              <div className="flex items-center gap-4 pt-4">
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="featured-project-github-btn"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 flex items-center gap-2 transition-all shadow-md"
                >
                  <Github className="w-4 h-4" /> GitHub Repo
                </a>
                <button
                  onClick={() => setSelectedProject(featuredProject)}
                  data-testid="featured-project-details-btn"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
                >
                  View Details
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Grid of Remaining Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gridProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              data-testid={`project-card-${project.title.toLowerCase().replace(/[\s/]+/g, '-')}`}
              className="bg-[#1E293B]/80 border border-slate-700/70 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0F172A]/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-mono text-cyan-400 border border-slate-700">
                    {project.category || "Hardware Design"}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-800 text-slate-400">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h4>

                  <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`project-github-${project.id}`}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono"
                >
                  <Github className="w-4 h-4" /> Code
                </a>
                <button
                  onClick={() => setSelectedProject(project)}
                  data-testid={`project-details-${project.id}`}
                  className="px-4 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 transition-all text-xs font-semibold"
                >
                  Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#1E293B] border border-slate-700 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              <button
                onClick={() => setSelectedProject(null)}
                data-testid="modal-close-btn"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-all z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 w-full">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-slate-100">{selectedProject.title}</h3>

                <p className="text-slate-300 leading-relaxed text-base">
                  {selectedProject.description}
                </p>

                <div className="pt-4 border-t border-slate-700 flex items-center justify-end gap-4">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" /> View GitHub Repository
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
