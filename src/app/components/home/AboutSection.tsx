import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section id="about" className="px-6 md:px-12 container mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-serif text-4xl text-text-dark mb-12 flex items-center gap-4">
          <span className="text-pink-accent font-display text-5xl">01.</span> About Me
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column - Bio */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg text-text-dark leading-relaxed">
              I’m <span className="font-semibold">Dao Hoang Thanh Binh</span>, a Professional Communication student interested in creative strategy, media planning, and digital communication. My work focuses on turning audience insights into clear and engaging campaign ideas. I enjoy combining strategy, storytelling, and creativity to create communication that connects with people.
            </p>

            <div className="bg-white p-6 rounded-xl border border-soft-border shadow-sm">
              <h3 className="font-serif text-xl mb-2 text-pink-accent">Current Focus</h3>
              <p className="text-text-muted leading-relaxed">
                Strategic communication, branding, market analysis, audience insights, digital media, and creative campaign development.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-soft-border shadow-sm">
              <h3 className="font-serif text-xl mb-2 text-pink-accent">Career Direction</h3>
              <p className="text-text-muted leading-relaxed">
                Research-driven thinking, communication strategy, media planning, and translating insights into creative ideas.
              </p>
            </div>
            
            <div className="mt-8 p-6 bg-pink-accent/10 border-l-4 border-pink-accent rounded-r-xl">
              <p className="font-hand text-2xl text-text-dark italic">
                "I turn audience insights into communication ideas that feel clear, useful, and memorable."
              </p>
            </div>
          </div>

          {/* Right Column - Profile Card */}
          <div className="lg:col-span-5">
            <div className="bg-soft-frame p-8 rounded-2xl border border-soft-border shadow-md relative">
              {/* Decorative tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/50 backdrop-blur-sm rotate-[-2deg] shadow-sm"></div>
              
              <h3 className="font-display text-2xl text-text-dark mb-6 text-center border-b border-soft-border pb-4">
                Profile Snapshot
              </h3>
              
              <ul className="space-y-4">
                <li className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-text-muted font-bold">Name</span>
                  <span className="font-serif text-lg">Dao Hoang Thanh Binh</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-text-muted font-bold">Major</span>
                  <span className="font-serif text-lg">Professional Communication</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-text-muted font-bold">University</span>
                  <span className="font-serif text-lg">RMIT University Vietnam</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-text-muted font-bold">Location</span>
                  <span className="font-serif text-lg">District 7, Ho Chi Minh City</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-text-muted font-bold">Focus</span>
                  <span className="font-serif text-lg">Communication Strategy & Campaigns</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
