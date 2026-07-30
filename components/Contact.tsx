"use client";

import { useState } from "react";
import { Mail, Linkedin, Github, Send, CheckCircle2, Sparkles, Copy, ExternalLink } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("naddysyaf@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Let's <span className="text-blue-600">Connect</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            I'm always interested in internship opportunities, collaborations, and learning experiences. Feel free to reach out!
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Info Cards (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex items-start gap-4 hover:border-blue-300 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</h3>
                <a
                  href="mailto:naddysyaf@gmail.com"
                  className="text-base font-bold text-slate-800 hover:text-blue-600 transition-colors block"
                >
                  naddysyaf@gmail.com
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 pt-1"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex items-start gap-4 hover:border-blue-300 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Linkedin className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">LinkedIn</h3>
                <a
                  href="http://www.linkedin.com/in/nadia-syafiqah-zulkipli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-slate-800 hover:text-blue-600 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>linkedin.com/in/nadia-syafiqah-zulkipli</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
                <p className="text-xs text-slate-500">Connect for professional updates & insights</p>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex items-start gap-4 hover:border-blue-300 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Github className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">GitHub</h3>
                <a
                  href="http://github.com/nadiamel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-slate-800 hover:text-blue-600 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>github.com/nadiamel</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
                <p className="text-xs text-slate-500">Explore code repositories & project work</p>
              </div>
            </div>

          </div>

          {/* Interactive Contact Form (7 Columns) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-md relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-in-up">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Message Sent Successfully!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto">
                    Thank you for reaching out. I have received your message and will get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Send a Message</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 text-slate-800 placeholder-slate-400 text-sm transition-all"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 text-slate-800 placeholder-slate-400 text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Nadia, I would like to discuss an opportunity..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 text-slate-800 placeholder-slate-400 text-sm transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-200"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
