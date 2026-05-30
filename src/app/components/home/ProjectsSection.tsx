import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { projects } from "../../data/projects";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const filters = [
  "All",
  "Professional Writing",
  "Creative Campaign",
  "Media Planning",
  "UX and E-commerce",
  "Communication Strategy"
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter(p => 
    activeFilter === "All" || p.tags.includes(activeFilter)
  );

  return (
    <section id="projects" className="px-6 md:px-12 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <h2 className="font-serif text-4xl text-text-dark mb-2 flex items-center gap-4">
            <span className="text-pink-accent font-display text-5xl">02.</span> Selected Projects
          </h2>
          <p className="text-text-muted text-lg font-hand mt-4 ml-16">
            A collection of campaign, communication, media, and digital experience projects.
          </p>
        </div>

        {/* Filters */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-3 scrollbar-hide hide-scroll-bar">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                activeFilter === filter 
                  ? "bg-pink-accent text-white border-pink-accent" 
                  : "bg-white text-text-muted border-soft-border hover:border-pink-accent"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 pb-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="w-full group"
              >
                <div className="bg-soft-frame rounded-xl p-4 border-2 border-transparent hover:border-pink-accent transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2 h-full flex flex-col">
                  {/* Thumbnail area */}
                  <div className="w-full aspect-video bg-white rounded-lg overflow-hidden relative mb-6 border border-soft-border">
                    {/* Placeholder for PDF/Video thumbnail - using B&W styling */}
                    <div className="absolute inset-0 bg-text-dark/5 group-hover:bg-transparent transition-colors z-10 mix-blend-multiply"></div>
                    <div className="w-full h-full bg-cream-bg flex items-center justify-center filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500">
                      {project.id === "earth-day" && project.caseStudy.slideImages.length >= 2 ? (
                        <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#FBF4EB] p-4">
                          <img src={project.caseStudy.slideImages[0].image} className="absolute left-2 w-1/2 rounded shadow-md transform -rotate-6" alt="Thumbnail 1" />
                          <img src={project.caseStudy.slideImages[1].image} className="absolute right-2 w-1/2 rounded shadow-lg transform rotate-3" alt="Thumbnail 2" />
                        </div>
                      ) : project.caseStudy.slideImages.length > 0 ? (
                        project.caseStudy.slideImages[0].isDesignedCard ? (
                          <div className="w-full h-full flex items-center justify-center bg-cream-bg p-6 text-center">
                            <h4 className="font-serif text-xl md:text-2xl text-text-dark bg-white border border-soft-border p-4 shadow-sm rounded-lg w-full">
                              {project.caseStudy.slideImages[0].cardText}
                            </h4>
                          </div>
                        ) : (
                          <ImageWithFallback
                            src={project.caseStudy.slideImages[0].image}
                            alt={`${project.title} cover`}
                            className="w-full h-full object-cover"
                          />
                        )
                      ) : (
                        <div className="text-center p-4">
                          <span className="font-display text-4xl text-text-dark opacity-20">{project.title}</span>
                        </div>
                      )}
                    </div>
                    {/* Pink Label overlay */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className="bg-pink-accent text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-grow flex flex-col">
                    <h3 className="font-serif text-2xl font-bold text-text-dark mb-3 group-hover:text-pink-accent transition-colors">
                      {project.title.replace(/Toolkit/i, "Project")}
                    </h3>
                    <p className="text-text-muted text-sm mb-6 flex-grow">
                      {project.summary}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.skills.slice(0, 3).map((skill, idx) => (
                        <span key={idx} className="text-xs bg-white border border-soft-border px-2 py-1 rounded text-text-muted">
                          {skill}
                        </span>
                      ))}
                      {project.skills.length > 3 && (
                        <span className="text-xs bg-white border border-soft-border px-2 py-1 rounded text-text-muted">
                          +{project.skills.length - 3}
                        </span>
                      )}
                    </div>

                    <Link 
                      to={`/projects/${project.id}`}
                      className="inline-block w-full text-center py-3 bg-text-dark text-white rounded-lg font-medium hover:bg-pink-accent transition-colors mt-auto"
                    >
                      View Case Study
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
