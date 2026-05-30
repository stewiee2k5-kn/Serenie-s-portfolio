import { motion } from "motion/react";
import { ArrowRight, BookOpen, Leaf, Target, Lightbulb, Edit3, MessageSquare, MonitorSmartphone, Heart, Presentation, ScrollText, CheckCircle2 } from "lucide-react";
import { ImageCarousel } from "../components/case-study/ImageCarousel";
import earthDaySocialMockup from "../../imports/SOCIAL_POST_COMM2495_ASN03_Group02_Class01.png";
import earthDayBlogScreenshot from "../../imports/BLOG_POST_COMM2495_ASN03_Group02_Class01.jpg";

export function EarthDayCaseStudy({ project }: { project: any }) {
  const { caseStudy } = project;

  const scrollToFeatured = () => {
    document.getElementById('featured-images')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToDeliverables = () => {
    document.getElementById('final-outputs')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-24">
      {/* Hero section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 relative"
      >
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/2">
            <span className="bg-[#FF8FAB] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm mb-6 inline-block">
              {project.category}
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6 mt-2 text-[#1E1E1E]">
              {project.title.replace('Toolkit', 'Project')}
            </h1>
            <p className="text-xl text-text-muted leading-relaxed font-serif italic mb-8">
              {caseStudy.overview}
            </p>

            {/* Meta Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-[#FBF4EB] p-4 rounded-xl border border-[#E8D8D2]">
                <h4 className="text-xs uppercase tracking-widest text-text-muted font-bold mb-1">Course</h4>
                <p className="text-[#1E1E1E] text-sm font-medium">COMM2495 Professional Writing</p>
              </div>
              <div className="bg-[#FBF4EB] p-4 rounded-xl border border-[#E8D8D2]">
                <h4 className="text-xs uppercase tracking-widest text-text-muted font-bold mb-1">Project Type</h4>
                <p className="text-[#1E1E1E] text-sm font-medium">University project</p>
              </div>
              <div className="bg-[#FBF4EB] p-4 rounded-xl border border-[#E8D8D2]">
                <h4 className="text-xs uppercase tracking-widest text-text-muted font-bold mb-1">Formats</h4>
                <p className="text-[#1E1E1E] text-sm font-medium">Blog post, social media post</p>
              </div>
              <div className="bg-[#FBF4EB] p-4 rounded-xl border border-[#E8D8D2]">
                <h4 className="text-xs uppercase tracking-widest text-text-muted font-bold mb-1">Focus</h4>
                <p className="text-[#1E1E1E] text-sm font-medium">Energy saving, Gen Z, household routines, digital carbon footprint</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button onClick={scrollToFeatured} className="bg-[#1E1E1E] text-white px-6 py-3 rounded-full font-medium hover:bg-[#FF8FAB] transition-colors shadow-sm">
                View Featured Images
              </button>
              <button onClick={scrollToDeliverables} className="bg-white text-[#1E1E1E] border border-[#E8D8D2] px-6 py-3 rounded-full font-medium hover:border-[#FF8FAB] hover:text-[#FF8FAB] transition-colors shadow-sm">
                View Deliverables
              </button>
            </div>
          </div>

          {/* Hero Visual Collage */}
          <div className="lg:w-1/2 relative min-h-[500px] w-full bg-[#FBF4EB] rounded-[2rem] border border-[#E8D8D2] overflow-hidden flex items-center justify-center p-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
            
            <motion.div 
              initial={{ rotate: -5, x: -20, y: 20 }}
              animate={{ rotate: -2, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute left-8 md:left-12 top-12 z-10 w-48 md:w-64 shadow-xl rounded-xl border border-white/50 overflow-hidden bg-white"
            >
              <img src={earthDaySocialMockup} alt="Social Media Post" className="w-full h-auto object-cover" />
            </motion.div>

            <motion.div 
              initial={{ rotate: 5, x: 20, y: -20 }}
              animate={{ rotate: 2, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute right-8 md:right-12 bottom-12 z-20 w-56 md:w-72 shadow-2xl rounded-xl border border-white/50 overflow-hidden bg-white max-h-[350px]"
            >
              <img src={earthDayBlogScreenshot} alt="Blog Post" className="w-full h-auto object-cover object-top" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Featured Images section */}
      <section id="featured-images" className="scroll-mt-32">
        <div className="mb-8">
          <h2 className="font-serif text-3xl mb-2 text-[#1E1E1E]">Featured Images</h2>
          <p className="text-xl text-text-muted italic font-serif">Two final communication outputs from the Earth Day 2026 project.</p>
        </div>
        <ImageCarousel slides={caseStudy.slideImages || []} />
      </section>

      {/* Case Study Content Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="bg-white p-8 md:p-10 rounded-3xl border border-[#E8D8D2] shadow-sm relative overflow-hidden group hover:border-[#FF8FAB]/30 transition-colors">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#1E3A8A]/5 rounded-full blur-2xl group-hover:bg-[#1E3A8A]/10 transition-colors"></div>
          <Target className="text-[#1E3A8A] mb-6" size={32} />
          <h3 className="font-serif text-2xl mb-4 text-[#1E1E1E]">1. Communication Challenge</h3>
          <p className="text-text-muted leading-relaxed">
            {caseStudy.problem}
          </p>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl border border-[#E8D8D2] shadow-sm relative overflow-hidden group hover:border-[#FF8FAB]/30 transition-colors">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#FF8FAB]/5 rounded-full blur-2xl group-hover:bg-[#FF8FAB]/10 transition-colors"></div>
          <MessageSquare className="text-[#FF8FAB] mb-6" size={32} />
          <h3 className="font-serif text-2xl mb-4 text-[#1E1E1E]">2. Audience Insight</h3>
          <p className="text-text-muted leading-relaxed">
            {caseStudy.audience}
          </p>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl border border-[#E8D8D2] shadow-sm relative overflow-hidden group hover:border-[#FF8FAB]/30 transition-colors">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F97316]/5 rounded-full blur-2xl group-hover:bg-[#F97316]/10 transition-colors"></div>
          <Lightbulb className="text-[#F97316] mb-6" size={32} />
          <h3 className="font-serif text-2xl mb-4 text-[#1E1E1E]">3. Strategy</h3>
          <p className="text-text-muted leading-relaxed">
            {caseStudy.strategy}
          </p>
        </div>

        <div className="bg-[#1E1E1E] p-8 md:p-10 rounded-3xl border border-[#1E1E1E] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50"></div>
          <div className="relative z-10 flex flex-col h-full justify-center">
            <h3 className="font-serif text-2xl mb-6 text-white/80 uppercase tracking-widest text-sm">4. Core Message</h3>
            <p className="font-serif text-3xl md:text-4xl text-white leading-tight">
              "{caseStudy.keyMessage}"
            </p>
          </div>
        </div>
      </section>

      {/* Visual storytelling section */}
      <section className="bg-[#FBF4EB] p-8 md:p-16 rounded-[2.5rem] border border-[#E8D8D2]">
        <h2 className="font-serif text-3xl mb-10 text-center text-[#1E1E1E]">How the 2 Outputs Work Together</h2>
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 max-w-4xl mx-auto">
          
          <div className="bg-white flex-1 p-8 rounded-2xl border border-[#E8D8D2] shadow-sm text-center relative">
            <Heart className="mx-auto text-[#FF8FAB] mb-4" size={40} strokeWidth={1.5} />
            <h3 className="font-serif text-2xl mb-3 text-[#1E1E1E]">Blog Post</h3>
            <p className="text-text-muted">Humanises energy saving through home, family, and shared routines.</p>
          </div>

          <div className="hidden md:flex items-center justify-center">
            <ArrowRight className="text-[#FF8FAB] animate-pulse" size={32} />
          </div>
          
          <div className="bg-white flex-1 p-8 rounded-2xl border border-[#E8D8D2] shadow-sm text-center relative">
            <MonitorSmartphone className="mx-auto text-[#1E3A8A] mb-4" size={40} strokeWidth={1.5} />
            <h3 className="font-serif text-2xl mb-3 text-[#1E1E1E]">Social Post</h3>
            <p className="text-text-muted">Turns digital energy waste into quick, shareable Gen Z micro-actions.</p>
          </div>

        </div>
      </section>

      {/* Deliverables Section */}
      <section id="final-outputs" className="scroll-mt-32">
        <h2 className="font-serif text-3xl mb-10 text-center text-[#1E1E1E]">Final Communication Outputs</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Card 1: Blog Post */}
          <div className="bg-white rounded-[2rem] border border-[#E8D8D2] shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="h-64 overflow-hidden bg-gray-50 border-b border-[#E8D8D2] relative">
              <img src={earthDayBlogScreenshot} alt="Blog Post" className="w-full h-full object-cover object-top opacity-90" />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="bg-[#FBF4EB] py-1.5 px-3 rounded-md self-start mb-4 text-xs font-bold text-[#F97316] uppercase tracking-widest border border-[#F97316]/20">Output 1</div>
              <h3 className="font-serif text-3xl mb-2 text-[#1E1E1E]">Blog Post</h3>
              <p className="text-lg font-serif italic text-text-muted mb-6 border-b border-[#E8D8D2] pb-6">The House Is Lit. But When Was the Last Time It Felt Warm?</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <strong className="flex items-center gap-2 text-sm uppercase tracking-wider text-[#1E1E1E] mb-2">
                    <Target size={16} className="text-[#FF8FAB]"/> Purpose
                  </strong>
                  <p className="text-text-muted leading-relaxed">Turn energy saving into an emotional family story about shared meals, shared spaces, lower electricity use, and stronger household connection.</p>
                </div>
                <div>
                  <strong className="flex items-center gap-2 text-sm uppercase tracking-wider text-[#1E1E1E] mb-3">
                    <CheckCircle2 size={16} className="text-[#22C55E]"/> Skills Applied
                  </strong>
                  <div className="flex flex-wrap gap-2">
                    {["Feature writing", "Sustainability communication", "Emotional storytelling", "Behavioural framing", "Public awareness writing"].map((skill, i) => (
                      <span key={i} className="bg-[#FEFAEE] border border-[#E8D8D2] px-3 py-1 rounded-full text-xs text-[#1E1E1E]">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Social Media Post */}
          <div className="bg-white rounded-[2rem] border border-[#E8D8D2] shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="h-64 overflow-hidden bg-gray-50 border-b border-[#E8D8D2] relative flex items-center justify-center p-6">
              <img src={earthDaySocialMockup} alt="Social Media Post" className="h-full w-auto object-contain drop-shadow-md rounded-lg" />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="bg-[#FBF4EB] py-1.5 px-3 rounded-md self-start mb-4 text-xs font-bold text-[#1E3A8A] uppercase tracking-widest border border-[#1E3A8A]/20">Output 2</div>
              <h3 className="font-serif text-3xl mb-2 text-[#1E1E1E]">Social Media Post</h3>
              <p className="text-lg font-serif italic text-text-muted mb-6 border-b border-[#E8D8D2] pb-6">The Secret Blind Spot of the Eco-conscious Generation</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <strong className="flex items-center gap-2 text-sm uppercase tracking-wider text-[#1E1E1E] mb-2">
                    <Target size={16} className="text-[#FF8FAB]"/> Purpose
                  </strong>
                  <p className="text-text-muted leading-relaxed">Reveal the hidden energy cost of daily digital habits and encourage Gen Z to reduce their digital carbon footprint through simple actions.</p>
                </div>
                <div>
                  <strong className="flex items-center gap-2 text-sm uppercase tracking-wider text-[#1E1E1E] mb-3">
                    <CheckCircle2 size={16} className="text-[#22C55E]"/> Skills Applied
                  </strong>
                  <div className="flex flex-wrap gap-2">
                    {["Social copywriting", "Digital sustainability messaging", "Gen Z audience insight", "Micro-action framing", "Educational content writing"].map((skill, i) => (
                      <span key={i} className="bg-[#FEFAEE] border border-[#E8D8D2] px-3 py-1 rounded-full text-xs text-[#1E1E1E]">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Writing Process */}
      

      {/* Skills Shown Section */}
      <section className="bg-[#FBF4EB] p-8 md:p-12 rounded-[2rem] border border-[#E8D8D2] mb-20">
        <h2 className="font-serif text-3xl mb-4 text-center text-[#1E1E1E]">Skills Demonstrated</h2>
        <div className="flex flex-wrap justify-center gap-3 mt-8 max-w-3xl mx-auto">
          {[
            "Professional writing", "Blog writing", "Social copywriting", 
            "Audience insight", "Sustainability communication", "Content strategy", 
            "Behaviour change communication", "Visual presentation"
          ].map((skill, idx) => (
            <div key={idx} className="bg-white text-center py-3 px-6 rounded-full border border-[#E8D8D2] shadow-sm font-medium text-[#1E1E1E] hover:border-[#FF8FAB] transition-colors">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Reflection */}
      <section className="mb-20 p-10 md:p-16 bg-white rounded-[2.5rem] border border-[#E8D8D2] text-center max-w-4xl mx-auto shadow-sm relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#FF8FAB]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#22C55E]/10 rounded-full blur-3xl"></div>
        <Edit3 className="mx-auto text-[#FF8FAB]/40 mb-6" size={48} />
        <h2 className="font-serif text-3xl mb-8 text-[#1E1E1E]">Reflection</h2>
        <p className="text-xl md:text-2xl leading-relaxed text-text-muted italic relative z-10 font-serif">
          "{caseStudy.reflection}"
        </p>
      </section>
    </div>
  );
}