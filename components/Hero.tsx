import Image from "next/image";
import { ArrowRight, Mail, Download, Sparkles, Database, BarChart3 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/70 via-slate-50 to-[#F8FAFC]"
    >
      {/* Ambient background blur spots */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-80 h-80 bg-sky-300/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-medium shadow-sm animate-fade-in-down">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Internship & Full-Time Roles</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">
                Nadia Syafiqah
              </span>{" "}
              👋
            </h1>

            {/* Subheading */}
            <h2 className="text-lg sm:text-xl font-semibold text-blue-700 leading-snug">
              Junior Functional Consultant <span className="text-slate-300">|</span> Computer Science (Data Engineering) Student <span className="text-slate-300">|</span> Aspiring Data Analyst
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              I'm passionate about transforming business problems into data-driven solutions. I enjoy building web applications, analyzing data, creating dashboards, and learning Microsoft Dynamics 365 Business Central. My goal is to become a skilled Functional Consultant and Data Analyst who helps organizations improve their business processes through technology.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200 group"
              >
                View Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
              >
                <Mail className="w-5 h-5 text-blue-600" />
                Contact Me
              </a>
            </div>

            {/* Quick Feature Highlights */}
            <div className="pt-6 border-t border-slate-200/60 grid grid-cols-3 gap-4 max-w-lg">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Focus</p>
                  <p className="text-sm font-semibold text-slate-800">Power BI & ERP</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-sky-50 text-sky-600">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Degree</p>
                  <p className="text-sm font-semibold text-slate-800">UTM CS (Data)</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Platform</p>
                  <p className="text-sm font-semibold text-slate-800">Dynamics 365</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Profile Image & Accent Graphic */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-sky-400 rounded-3xl transform rotate-3 scale-95 opacity-20 blur-lg animate-pulse-subtle" />

              {/* Card Frame */}
              <div className="relative bg-white p-3 sm:p-4 rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-500/10">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100">
                  <Image
                    src="/profile.jpg"
                    alt="Nadia Syafiqah - Junior Functional Consultant & Data Analyst"
                    fill
                    priority
                    className="object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                  {/* Bottom overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">UTM Data Engineering</p>
                    <p className="text-lg font-bold">Nadia Syafiqah</p>
                  </div>
                </div>

                {/* Floating Badge 1: Top Left */}
                <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-200/80 shadow-md flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-blue-600 animate-ping" />
                  <span className="text-xs font-bold text-slate-800">Functional Consulting</span>
                </div>

                {/* Floating Badge 2: Bottom Right */}
                <div className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-200/80 shadow-md flex items-center gap-2 text-xs font-bold text-slate-800">
                  <span className="text-blue-600">📊</span> Power BI & SQL
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
