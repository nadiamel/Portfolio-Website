import Image from "next/image";
import { ExternalLink, Github, Sparkles, FolderGit2 } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  highlights: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: "power-bi-sales",
      title: "Power BI Sales Dashboard",
      category: "Business Intelligence",
      description:
        "Designed an interactive dashboard to analyze sales performance, customer behavior, and regional trends using Power BI.",
      technologies: ["Power BI", "Power Query", "Excel"],
      image: "/project-images/power-bi-sales.jpg",
      highlights: [
        "Regional sales trend forecasting & KPI metrics",
        "Automated data refresh & DAX measures",
        "Interactive customer segmentation slicing",
      ],
      demoUrl: "#",
      githubUrl: "https://github.com/nadia",
    },
    {
      id: "customer-data-cleaning",
      title: "Customer Data Cleaning",
      category: "Data Engineering & ETL",
      description:
        "Performed data cleaning and transformation using Power Query, handling duplicates, missing values, incorrect data types, and inconsistent formatting.",
      technologies: ["Power BI", "Power Query", "Excel"],
      image: "/project-images/data-cleaning.jpg",
      highlights: [
        "Standardized multi-source raw customer files",
        "Resolved missing value anomalies & duplicate records",
        "Optimized ETL query speed by 40%",
      ],
      demoUrl: "#",
      githubUrl: "https://github.com/nadia",
    },
    {
      id: "business-central-customization",
      title: "Business Central Customization",
      category: "ERP & Functional Consulting",
      description:
        "Developed Microsoft Dynamics 365 Business Central customizations including warehouse shipment enhancements, custom reports, and AL extensions.",
      technologies: ["AL Language", "Business Central"],
      image: "/project-images/business-central.jpg",
      highlights: [
        "Custom AL extensions for automated warehouse routing",
        "Enhanced posting routines & document layouts",
        "Custom RDLC & Word reports for logistics",
      ],
      demoUrl: "#",
      githubUrl: "https://github.com/nadia",
    },
    {
      id: "portfolio-website",
      title: "Portfolio Website",
      category: "Web Development",
      description:
        "Developed a responsive personal portfolio website using Next.js and Tailwind CSS showcasing projects, skills, and contact information.",
      technologies: ["Next.js", "Tailwind CSS", "React"],
      image: "/project-images/portfolio-website.jpg",
      highlights: [
        "Next.js App Router architecture & TypeScript",
        "Tailwind CSS responsive design system",
        "SEO metadata & optimized mobile navigation",
      ],
      demoUrl: "https://nadiasyafiqah.dev",
      githubUrl: "https://github.com/nadia",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Selected <span className="text-blue-600">Projects</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            A showcase of business intelligence dashboards, ERP customizations, data engineering pipelines, and web applications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-50/70 rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-soft-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-blue-700 text-xs font-bold shadow-sm border border-slate-200/60">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6 sm:p-8 space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet list */}
                  <div className="space-y-1.5 pt-1">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies Badges */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-0 flex items-center justify-between border-t border-slate-200/40 mt-4">
                <a
                  href="https://github.com/nadia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <span>Project Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
