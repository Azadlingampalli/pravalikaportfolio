import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Mail, Send, CheckCircle2, Phone, MapPin, Github, Linkedin } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await axios.post(`${BACKEND_URL}/api/contact`, formData);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-24 bg-[#111827] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Let's Collaborate on Hardware & Silicon
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Have an opportunity in RTL Design, FPGA engineering, or AI hardware research? Reach out below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1E293B]/80 border border-slate-700/70 p-8 rounded-3xl shadow-xl space-y-6">
              <h3 className="text-2xl font-bold text-slate-100">Contact Information</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Feel free to connect for internships, full-time engineering roles, research collaborations, or technical discussions.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-700/60 font-mono text-sm">
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="p-3 rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Email:</span>
                    <a href="mailto:vemulapravalikasrinivas@gmail.com" className="text-cyan-400 hover:underline">
                      vemulapravalikasrinivas@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-slate-300">
                  <div className="p-3 rounded-xl bg-purple-600/10 text-purple-400 border border-purple-500/20">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Phone:</span>
                    <span className="text-slate-200">+91-8790191559</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-slate-300">
                  <div className="p-3 rounded-xl bg-cyan-600/10 text-cyan-400 border border-cyan-500/20">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Location:</span>
                    <span className="text-slate-200">RGUKT Basar, India</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-700/60 flex items-center gap-4">
                <a
                  href="https://github.com/vemulapravalikasrinivas-bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-github-link"
                  className="p-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-linkedin-link"
                  className="p-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmit}
              data-testid="contact-form"
              className="bg-[#1E293B]/80 border border-slate-700/70 p-8 sm:p-10 rounded-3xl shadow-xl space-y-6"
            >
              {success && (
                <div data-testid="contact-success-alert" className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="text-sm">Message sent successfully! Pravalika will get back to you soon.</span>
                </div>
              )}

              {error && (
                <div data-testid="contact-error-alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 uppercase">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    data-testid="contact-name-input"
                    placeholder="Full Name"
                    className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 uppercase">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    data-testid="contact-email-input"
                    placeholder="@example.com"
                    className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 uppercase">Subject</label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  data-testid="contact-subject-input"
                  placeholder=" Inquiry"
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 uppercase">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  data-testid="contact-message-input"
                  placeholder="Hello Pravalika, we would love to discuss With you..."
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                data-testid="contact-submit-btn"
                className="w-full py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </motion.form>
          </div>

        </div>

      </div>
    </section>
  );
}