import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Strategy and Research",
    skills: ["Audience research", "Market analysis", "SWOT analysis", "Positioning", "Campaign framework", "Consumer insight", "Primary research", "Secondary research", "Quantitative research", "Qualitative research", "KPI planning"]
  },
  {
    title: "Creative and Branding",
    skills: ["Big idea development", "Creative concepting", "Copywriting", "Professional writing", "Key message writing", "Storytelling", "Storyboard planning", "Art direction", "Branding", "Content creation", "Presentation design"]
  },
  {
    title: "Digital and Media",
    skills: ["Media planning", "Digital campaign planning", "Social media strategy", "UX evaluation", "E-commerce planning", "Website optimisation", "Conversion funnel design", "CTA strategy", "SEO", "GA4 performance reading", "Content performance review"]
  },
  {
    title: "Communication and Collaboration",
    skills: ["Teamwork", "Presentation", "Problem solving", "Research synthesis", "Strategic thinking", "Client thinking", "Pitching", "Communication", "Time management"]
  }
];

const tools = ["Figma", "Canva", "CapCut", "Adobe Illustrator", "Google Analytics 4", "PowerPoint", "Excel"];

export function SkillsSection() {
  return (
    <section id="skills" className="px-6 md:px-12 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-serif text-4xl text-text-dark mb-12 flex items-center gap-4">
          <span className="text-pink-accent font-display text-5xl">03.</span> Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-soft-frame p-8 rounded-2xl border border-soft-border shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-serif text-2xl text-pink-accent mb-6 pb-4 border-b border-soft-border">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-3 py-1.5 bg-white border border-soft-border text-text-dark text-sm rounded-full hover:border-pink-accent hover:text-pink-accent cursor-default transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white p-8 rounded-2xl border border-soft-border text-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-accent to-transparent opacity-50"></div>
          <h3 className="font-serif text-xl text-text-dark mb-6">Software & Tools</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool, idx) => (
              <span 
                key={idx} 
                className="px-4 py-2 bg-cream-bg border border-soft-border text-text-dark font-medium rounded-full shadow-sm hover:-translate-y-1 transition-transform"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
