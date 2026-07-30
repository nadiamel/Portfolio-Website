"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Tagline */}
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg font-bold text-white tracking-tight">
              Nadia Syafiqah
            </h3>
            <p className="text-xs text-slate-400">
              Junior Functional Consultant & Data Analyst
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:naddysyaf@gmail.com"
              aria-label="Email Nadia Syafiqah"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href="http://www.linkedin.com/in/nadia-syafiqah-zulkipli"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nadia Syafiqah on LinkedIn"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/nadiamel"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nadia Syafiqah on GitHub"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
          </button>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-8 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Nadia Syafiqah. All rights reserved.</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
