import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Shield, Lock, LogOut, Plus, Edit, Trash2, CheckCircle2, X, ArrowLeft, Layers, Cpu, BookOpen, Award, MessageSquare } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function AdminDashboard() {
  const [token, setToken] = useState(localStorage.getItem("admin_token") || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("projects");

  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [research, setResearch] = useState([]);
  const [education, setEducation] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [messages, setMessages] = useState([]);

  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState(null); // 'project', 'skill', etc.
  const [formData, setFormData] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      verifyAndFetchData();
    }
  }, [token]);

  const verifyAndFetchData = async () => {
    try {
      await axios.get(`${BACKEND_URL}/api/auth/verify`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAllData();
    } catch (err) {
      console.error(err);
      handleLogout();
    }
  };

  const fetchAllData = async () => {
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [pRes, sRes, rRes, eRes, cRes, mRes] = await Promise.all([
        axios.get(`${BACKEND_URL}/api/projects`),
        axios.get(`${BACKEND_URL}/api/skills`),
        axios.get(`${BACKEND_URL}/api/research`),
        axios.get(`${BACKEND_URL}/api/education`),
        axios.get(`${BACKEND_URL}/api/certifications`),
        axios.get(`${BACKEND_URL}/api/contacts`, { headers })
      ]);
      setProjects(pRes.data);
      setSkills(sRes.data);
      setResearch(rRes.data);
      setEducation(eRes.data);
      setCertifications(cRes.data);
      setMessages(mRes.data);
    } catch (err) {
      console.error("Error fetching admin data:", err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await axios.post(`${BACKEND_URL}/api/auth/login`, { email, password });
      const accessToken = res.data.access_token;
      localStorage.setItem("admin_token", accessToken);
      setToken(accessToken);
    } catch (err) {
      console.error(err);
      setLoginError("Invalid credentials. Please check test_credentials.md");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setToken("");
  };

  const handleDelete = async (endpoint, id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await axios.delete(`${BACKEND_URL}/api/${endpoint}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert("Failed to delete item");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const headers = { Authorization: `Bearer ${token}` };
    try {
      if (editingItem) {
        await axios.put(`${BACKEND_URL}/api/${modalType}/${editingItem.id || editingItem._id}`, formData, { headers });
      } else {
        await axios.post(`${BACKEND_URL}/api/${modalType}`, formData, { headers });
      }
      setEditingItem(null);
      setModalType(null);
      setFormData({});
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert("Failed to save item");
    }
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    if (item) {
      setFormData(item);
    } else {
      // Defaults based on type
      if (type === "projects") {
        setFormData({ title: "", description: "", techStack: ["Verilog"], imageUrl: "", githubUrl: "", featured: false, category: "Hardware" });
      } else if (type === "skills") {
        setFormData({ name: "", category: "Hardware Design", proficiency: 90, icon: "Cpu" });
      } else if (type === "research") {
        setFormData({ title: "", subtitle: "", description: "", tags: ["SNN"], date: "2025", imageUrl: "" });
      } else if (type === "education") {
        setFormData({ degree: "", institution: "", period: "", score: "", description: "" });
      } else if (type === "certifications") {
        setFormData({ title: "", issuer: "", date: "2025", credentialId: "", badgeUrl: "" });
      }
    }
  };

  if (!token) {
    return (
      <div data-testid="admin-login-page" className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        
        <div className="relative bg-[#1E293B] border border-slate-700/80 rounded-3xl p-8 sm:p-10 max-w-md w-full shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between pb-6 border-b border-slate-700 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-100">Admin Login</h2>
                <p className="text-xs text-cyan-400 font-mono">Pravalika Portfolio Portal</p>
              </div>
            </div>
            <Link
              to="/"
              data-testid="back-to-home-link"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          {loginError && (
            <div data-testid="login-error-alert" className="p-3.5 mb-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} data-testid="admin-login-form" className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-300 uppercase">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="admin-email-input"
                placeholder="admin@pravalika.dev"
                className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-300 uppercase">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="admin-password-input"
                placeholder="••••••••••••"
                className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              data-testid="admin-login-submit-btn"
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
            >
              <Lock className="w-4 h-4" /> Secure Admin Login
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-700 text-center text-xs text-slate-500 font-mono">
            Default credentials found in <span className="text-cyan-400">test_credentials.md</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="admin-dashboard-page" className="min-h-screen bg-[#0F172A] text-slate-100">
      {/* Top Bar */}
      <header className="bg-[#1E293B] border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-100">Admin Control Center</h1>
            <p className="text-xs text-cyan-400 font-mono">Pravalika Vemula Portfolio</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            data-testid="admin-view-site-btn"
            className="px-4 py-2 rounded-xl text-xs font-mono font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
          >
            View Live Site
          </Link>
          <button
            onClick={handleLogout}
            data-testid="admin-logout-btn"
            className="px-4 py-2 rounded-xl text-xs font-mono font-medium bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 flex items-center gap-1.5 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-[#1E293B]/80 p-2 rounded-2xl border border-slate-800">
          {[
            { id: "projects", name: "Projects", count: projects.length },
            { id: "skills", name: "Skills", count: skills.length },
            { id: "research", name: "Research", count: research.length },
            { id: "education", name: "Education", count: education.length },
            { id: "certifications", name: "Certifications", count: certifications.length },
            { id: "messages", name: "Messages", count: messages.length }
          ].map((tab) => (
            <button
              key={tab.id}
              data-testid={`admin-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <span>{tab.name}</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#0F172A] text-cyan-400">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content: Projects */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Manage Projects</h2>
              <button
                onClick={() => openModal("projects")}
                data-testid="add-project-btn"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-2 shadow-lg shadow-blue-500/20"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((p) => (
                <div key={p.id} className="bg-[#1E293B] border border-slate-700/80 p-6 rounded-2xl shadow-xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-cyan-400">{p.category}</span>
                      <h3 className="text-lg font-bold text-slate-100">{p.title}</h3>
                    </div>
                    {p.featured && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm line-clamp-2">{p.description}</p>
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
                    <button
                      onClick={() => openModal("projects", p)}
                      data-testid={`edit-project-${p.id}`}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Edit className="w-3.5 h-3.5 text-blue-400" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete("projects", p.id)}
                      data-testid={`delete-project-${p.id}`}
                      className="px-3 py-1.5 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Skills */}
        {activeTab === "skills" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Manage Skills</h2>
              <button
                onClick={() => openModal("skills")}
                data-testid="add-skill-btn"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" /> Add Skill
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((s) => (
                <div key={s.id} className="bg-[#1E293B] border border-slate-700/80 p-6 rounded-2xl shadow-xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-base font-bold text-slate-100">{s.name}</h3>
                      <span className="text-xs font-mono text-cyan-400">{s.category}</span>
                    </div>
                    <span className="text-sm font-mono font-bold text-purple-400">{s.proficiency}%</span>
                  </div>
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
                    <button
                      onClick={() => openModal("skills", s)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Edit className="w-3.5 h-3.5 text-blue-400" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete("skills", s.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white text-xs font-mono flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Research */}
        {activeTab === "research" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Manage Research</h2>
              <button
                onClick={() => openModal("research")}
                data-testid="add-research-btn"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" /> Add Research
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {research.map((r) => (
                <div key={r.id} className="bg-[#1E293B] border border-slate-700/80 p-6 rounded-2xl shadow-xl space-y-4">
                  <span className="text-xs font-mono text-cyan-400">{r.date}</span>
                  <h3 className="text-lg font-bold text-slate-100">{r.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{r.description}</p>
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
                    <button
                      onClick={() => openModal("research", r)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Edit className="w-3.5 h-3.5 text-blue-400" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete("research", r.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-600/20 text-red-400 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Education */}
        {activeTab === "education" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Manage Education</h2>
              <button
                onClick={() => openModal("education")}
                data-testid="add-education-btn"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" /> Add Education
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {education.map((e) => (
                <div key={e.id} className="bg-[#1E293B] border border-slate-700/80 p-6 rounded-2xl shadow-xl space-y-4">
                  <span className="text-xs font-mono text-cyan-400">{e.period}</span>
                  <h3 className="text-lg font-bold text-slate-100">{e.degree}</h3>
                  <p className="text-sm font-semibold text-purple-400">{e.institution} - {e.score}</p>
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
                    <button
                      onClick={() => openModal("education", e)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Edit className="w-3.5 h-3.5 text-blue-400" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete("education", e.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-600/20 text-red-400 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Certifications */}
        {activeTab === "certifications" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Manage Certifications</h2>
              <button
                onClick={() => openModal("certifications")}
                data-testid="add-certification-btn"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" /> Add Certification
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((c) => (
                <div key={c.id} className="bg-[#1E293B] border border-slate-700/80 p-6 rounded-2xl shadow-xl space-y-4">
                  <span className="text-xs font-mono text-cyan-400">{c.date}</span>
                  <h3 className="text-lg font-bold text-slate-100">{c.title}</h3>
                  <p className="text-sm font-semibold text-purple-400">{c.issuer}</p>
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
                    <button
                      onClick={() => openModal("certifications", c)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Edit className="w-3.5 h-3.5 text-blue-400" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete("certifications", c.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-600/20 text-red-400 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Messages */}
        {activeTab === "messages" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Contact Submissions ({messages.length})</h2>

            <div className="space-y-4">
              {messages.map((m) => (
                <div key={m.id} className="bg-[#1E293B] border border-slate-700/80 p-6 rounded-2xl shadow-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-slate-100">{m.subject}</h3>
                      <p className="text-xs font-mono text-cyan-400">From: {m.name} ({m.email})</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      {new Date(m.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-300 text-sm bg-[#0F172A] p-4 rounded-xl border border-slate-800">
                    {m.message}
                  </p>
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={async () => {
                        await axios.delete(`${BACKEND_URL}/api/contacts/${m.id}`, {
                          headers: { Authorization: `Bearer ${token}` }
                        });
                        fetchAllData();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete Message
                    </button>
                  </div>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="text-center py-12 text-slate-500 font-mono">No messages received yet.</div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Edit / Add Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#1E293B] border border-slate-700 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => { setModalType(null); setEditingItem(null); }}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-slate-100 mb-6">
              {editingItem ? `Edit ${modalType}` : `Add New ${modalType}`}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              {modalType === "projects" && (
                <>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Title</label>
                    <input
                      type="text"
                      required
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Description</label>
                    <textarea
                      required
                      rows={3}
                      value={formData.description || ""}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      value={Array.isArray(formData.techStack) ? formData.techStack.join(", ") : formData.techStack || ""}
                      onChange={(e) => setFormData({ ...formData, techStack: e.target.value.split(",").map(s => s.trim()) })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Image URL</label>
                    <input
                      type="text"
                      value={formData.imageUrl || ""}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">GitHub URL</label>
                    <input
                      type="text"
                      value={formData.githubUrl || ""}
                      onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.featured || false}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="w-4 h-4 rounded bg-[#0F172A] border-slate-700 text-blue-600"
                    />
                    <label className="text-sm text-slate-300">Featured Project</label>
                  </div>
                </>
              )}

              {modalType === "skills" && (
                <>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Skill Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ""}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Category</label>
                    <input
                      type="text"
                      required
                      value={formData.category || ""}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Proficiency (0-100)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      max="100"
                      value={formData.proficiency || 90}
                      onChange={(e) => setFormData({ ...formData, proficiency: parseInt(e.target.value) })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                </>
              )}

              {modalType === "research" && (
                <>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Title</label>
                    <input
                      type="text"
                      required
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Subtitle</label>
                    <input
                      type="text"
                      value={formData.subtitle || ""}
                      onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Description</label>
                    <textarea
                      required
                      rows={3}
                      value={formData.description || ""}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Date / Period</label>
                    <input
                      type="text"
                      value={formData.date || ""}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                </>
              )}

              {modalType === "education" && (
                <>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Degree</label>
                    <input
                      type="text"
                      required
                      value={formData.degree || ""}
                      onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Institution</label>
                    <input
                      type="text"
                      required
                      value={formData.institution || ""}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Period</label>
                    <input
                      type="text"
                      value={formData.period || ""}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Score / CGPA</label>
                    <input
                      type="text"
                      value={formData.score || ""}
                      onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                </>
              )}

              {modalType === "certifications" && (
                <>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Title</label>
                    <input
                      type="text"
                      required
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Issuer</label>
                    <input
                      type="text"
                      required
                      value={formData.issuer || ""}
                      onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300">Date</label>
                    <input
                      type="text"
                      value={formData.date || ""}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100"
                    />
                  </div>
                </>
              )}

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => { setModalType(null); setEditingItem(null); }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}