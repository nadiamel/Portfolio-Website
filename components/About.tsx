import { GraduationCap, Briefcase, Heart, Cpu, Sparkles, CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Bachelor of Computer Science (Data Engineering) - UTM",
    "Business Process Analysis & ERP Solution Design",
    "Interactive Power BI Dashboards & Data Pipeline ETL",
    "Microsoft Dynamics 365 Business Central Enthusiast",
  ];

  const hobbies = [
    { name: "Videography", emoji: "🎥" },
    { name: "Baking", emoji: "🧁" },
    { name: "Crochet", emoji: "🧶" },
    { name: "Traveling", emoji: "✈️" },
    { name: "Exploring Tech", emoji: "🚀" },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get To Know Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About <span className="text-blue-600">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Narrative (8 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="prose prose-slate max-w-none text-base sm:text-lg text-slate-600 leading-relaxed space-y-4">
              <p className="font-semibold text-slate-900 text-xl">
                Hello! My name is <span className="text-blue-600">Nadia Syafiqah</span>.
              </p>

              <p>
                I am a graduate with a Bachelor of Computer Science in Data Engineering from <span className="font-semibold text-slate-800">Universiti Teknologi Malaysia (UTM)</span>.
              </p>

              <p>
                I have a strong interest in <span className="font-semibold text-slate-800">Data Analytics, Business Intelligence, ERP systems</span>, and <span className="font-semibold text-blue-600">Microsoft Dynamics 365 Business Central</span>.
              </p>

              <p>
                Throughout my learning journey, I have worked on projects involving <span className="font-medium text-slate-800">Power BI, Power Query, SQL, Python, Next.js, JavaScript</span>, and machine learning models.
              </p>

              <p>
                I enjoy solving business challenges through technology and continuously expanding my technical and analytical skills.
              </p>
            </div>

            {/* Key Highlights Checklist */}
            <div className="pt-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
                Core Competencies & Background
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-700 text-sm font-medium hover:border-blue-300 hover:bg-blue-50/50 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Cards (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50/60 to-slate-50 border border-blue-100/80 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Education</h3>
                  <p className="text-xs font-semibold text-blue-600">Graduated</p>
                </div>
              </div>
              <div className="border-t border-blue-100 pt-3">
                <h4 className="font-bold text-slate-800 text-sm">
                  Bachelor of Computer Science (Data Engineering)
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Universiti Teknologi Malaysia (UTM)
                </p>
              </div>
            </div>

            {/* Career Objective Card */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Career Goal</h3>
                  <p className="text-xs text-slate-500">Functional Consulting & Analytics</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Aiming to leverage my background in Data Engineering and ERP systems to help organizations streamline business processes and extract actionable business intelligence.
              </p>
            </div>

            {/* Outside of Tech (Hobbies) */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>Outside of Technology</span>
              </div>
              <p className="text-xs text-slate-500">
                When I'm not analyzing data or learning ERP modules, you'll find me indulging in my favorite creative hobbies:
              </p>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby) => (
                  <span
                    key={hobby.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-blue-50 hover:text-blue-700 transition-colors"
                  >
                    <span>{hobby.emoji}</span>
                    <span>{hobby.name}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
