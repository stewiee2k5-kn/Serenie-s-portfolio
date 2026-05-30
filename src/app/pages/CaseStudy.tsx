import { useParams, Link } from "react-router";
import { useEffect } from "react";
import { projects } from "../data/projects";
import { ImageCarousel } from "../components/case-study/ImageCarousel";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Play, Pause, Volume2, Maximize2 } from "lucide-react";
import { useState, useRef } from "react";
import { EarthDayCaseStudy } from "./EarthDayCaseStudy";

export function CaseStudy() {
  const { id } = useParams();
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];
  
  const nextProject = projects[(projectIndex + 1) % projects.length];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-serif">Project not found</h1>
        <Link to="/#projects" className="ml-4 text-pink-accent hover:underline">Go back</Link>
      </div>
    );
  }

  const { caseStudy } = project;

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 container mx-auto">
      <Link to="/#projects" className="inline-flex items-center gap-2 text-text-muted hover:text-pink-accent transition-colors mb-12">
        <ArrowLeft size={16} />
        Back to Projects
      </Link>

      {project.isEarthDayTheme ? (
        <EarthDayCaseStudy project={project} />
      ) : (
        <>
          {/* Hero */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="bg-pink-accent text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm mb-4 inline-block">
              {project.category}
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6 mt-4">
              {caseStudy.headline}
            </h1>
            <p className="text-xl md:text-2xl text-text-muted max-w-3xl leading-relaxed">
              {caseStudy.overview}
            </p>
          </motion.div>

          {/* Meta Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 py-8 border-y border-soft-border">
            <div>
              <h3 className="text-xs uppercase tracking-wider text-text-muted font-bold mb-2">My Role</h3>
              <p className="font-serif text-lg">{caseStudy.role}</p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-wider text-text-muted font-bold mb-2">Project Type</h3>
              <p className="font-serif text-lg">{caseStudy.projectType}</p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-wider text-text-muted font-bold mb-2">Key Message</h3>
              <p className="font-serif text-lg italic text-pink-accent">"{caseStudy.keyMessage}"</p>
            </div>
          </div>

          {/* Body Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
            <div className="lg:col-span-8 space-y-16">
              <section>
                <h2 className="font-serif text-3xl mb-6">The Problem</h2>
                <p className="text-lg leading-relaxed text-text-dark">{caseStudy.problem}</p>
              </section>
              
              <section>
                <h2 className="font-serif text-3xl mb-6">Target Audience</h2>
                <p className="text-lg leading-relaxed text-text-dark">{caseStudy.audience}</p>
              </section>

              <section className="p-8 bg-soft-frame rounded-2xl border border-soft-border relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-pink-accent/10 rounded-full blur-2xl"></div>
                <h2 className="font-serif text-3xl mb-4 relative z-10 text-pink-accent">Core Insight</h2>
                <p className="text-xl leading-relaxed text-text-dark font-medium relative z-10">"{caseStudy.insight}"</p>
              </section>

              <section>
                <h2 className="font-serif text-3xl mb-6">Strategy & Execution</h2>
                <div className="space-y-4">
                  <p className="text-lg leading-relaxed text-text-dark font-medium">{caseStudy.strategy}</p>
                  <p className="text-lg leading-relaxed text-text-dark">{caseStudy.execution}</p>
                </div>
              </section>
            </div>
            
            <div className="lg:col-span-4">
              <div className="bg-white p-8 rounded-2xl border border-soft-border shadow-sm sticky top-32">
                <h3 className="font-serif text-2xl mb-6 border-b border-soft-border pb-4">Key Deliverables</h3>
                <ul className="space-y-3 mb-8">
                  {caseStudy.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-text-muted">
                      <span className="text-pink-accent mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="font-serif text-2xl mb-6 border-b border-soft-border pb-4">Skills Applied</h3>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-cream-bg border border-soft-border text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Media Feature (Video if Spotify) */}
          {project.videoUrl && (
            <section className="mb-20">
              <h2 className="font-serif text-3xl mb-8">Final Concept Video</h2>
              <div className="bg-soft-frame p-4 rounded-2xl border border-soft-border shadow-sm">
                <div className="relative rounded-lg overflow-hidden bg-black aspect-video group">
                  <video 
                    src={project.videoUrl} 
                    controls 
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-center text-sm text-text-muted mt-4 font-medium italic">
                  Final video concept for Spotify, showing music as emotional movement.
                </p>
              </div>
            </section>
          )}

          {/* Featured Slides */}
          <section className="mb-20">
            <h2 className="font-serif text-3xl mb-8">Featured Slides</h2>
            <ImageCarousel slides={caseStudy.slideImages || []} />
          </section>

          {/* Reflection */}
          <section className="mb-20 p-12 bg-white rounded-[32px] border border-soft-border text-center max-w-4xl mx-auto shadow-sm">
            <h2 className="font-serif text-3xl mb-6">Reflection</h2>
            <p className="text-xl leading-relaxed text-text-muted italic">"{caseStudy.reflection}"</p>
          </section>
        </>
      )}

      {/* Next Project */}
      <div className="border-t border-soft-border pt-12 flex justify-between items-center mt-12">
        <Link 
          to="/#projects" 
          className="px-6 py-3 bg-white border border-soft-border text-text-dark rounded-full font-medium hover:border-pink-accent hover:text-pink-accent transition-colors shadow-sm"
        >
          Back to Projects
        </Link>
        <Link 
          to={`/projects/${nextProject.id}`} 
          className="px-6 py-3 bg-text-dark text-white rounded-full font-medium hover:bg-pink-accent transition-colors flex items-center gap-2 shadow-sm"
        >
          Next Project: {nextProject.title}
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
