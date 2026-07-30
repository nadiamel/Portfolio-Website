import {
  Code2,
  Layout,
  BarChart2,
  Database,
  Building2,
  Wrench,
  Sparkles,
} from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  skills: string[];
  gradient: string;
  badgeBg: string;
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Programming",
      icon: <Code2 className="w-5 h-5" />,
      description: "Core software engineering languages for data processing and web logic.",
      skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
      gradient: "from-blue-600 to-sky-500",
      badgeBg: "bg-blue-50 text-blue-700 border-blue-200/80",
    },
    {
      title: "Frontend",
      icon: <Layout className="w-5 h-5" />,
      description: "Modern web frameworks for building responsive user interfaces.",
      skills: ["React", "Next.js", "Tailwind CSS"],
      gradient: "from-sky-500 to-indigo-500",
      badgeBg: "bg-sky-50 text-sky-700 border-sky-200/80",
    },
    {
      title: "Data Analytics",
      icon: <BarChart2 className="w-5 h-5" />,
      description: "Business intelligence tools and query languages for decision insights.",
      skills: ["Power BI", "Power Query", "SQL", "Tableau", "Looker Studio"],
      gradient: "from-blue-600 to-blue-400",
      badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    },
    {
      title: "Big Data",
      icon: <Database className="w-5 h-5" />,
      description: "Scalable data processing and analytical libraries.",
      skills: ["Pandas", "PySpark", "Dask", "Modin"],
      gradient: "from-indigo-600 to-sky-400",
      badgeBg: "bg-blue-50 text-blue-700 border-blue-200/80",
    },
    {
      title: "ERP & Functional",
      icon: <Building2 className="w-5 h-5" />,
      description: "Enterprise resource planning and business process optimization.",
      skills: [
        "Microsoft Dynamics 365 Business Central",
        "Functional Consulting",
        "Warehouse Management",
        "Business Process Analysis",
      ],
      gradient: "from-blue-700 to-indigo-600",
      badgeBg: "bg-blue-100/70 text-blue-800 border-blue-300/80",
    },
    {
      title: "Other Tools",
      icon: <Wrench className="w-5 h-5" />,
      description: "Developer tooling, cloud services, and unified data platforms.",
      skills: ["Git", "GitHub", "VS Code", "Azure", "Microsoft Fabric"],
      gradient: "from-slate-700 to-slate-900",
      badgeBg: "bg-slate-100 text-slate-700 border-slate-200",
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-28 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            My <span className="text-blue-600">Skills</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            A comprehensive set of tools, technologies, and functional knowledge I use to solve real-world problems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-soft-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Category Header with Icon */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${category.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                  >
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {category.title}
                    </h3>
                    <span className="text-xs text-slate-400 font-medium">
                      {category.skills.length} competencies
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold border ${category.badgeBg} hover:scale-105 transition-transform duration-200 cursor-default`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
