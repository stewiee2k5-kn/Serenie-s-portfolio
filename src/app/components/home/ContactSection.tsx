import { motion } from "motion/react";
import { Link } from "react-router";
import { Copy, Mail, Instagram, ArrowRight, Check, Linkedin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "daothanhbinh422005@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success("Email copied.");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="px-6 md:px-12 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-soft-frame p-12 md:p-20 rounded-[40px] border border-soft-border shadow-md text-center relative overflow-hidden"
      >
        {/* Background embellishment */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/40 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display text-5xl text-pink-accent mb-6">Let's Connect</h2>
          <p className="text-xl text-text-dark font-serif mb-12">
            Have a project, collaboration, internship opportunity, or feedback? Let’s talk.
          </p>

          <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-6 mb-16">
            <a 
              href={`mailto:${email}`}
              className="flex items-center gap-2 px-8 py-4 bg-text-dark text-white rounded-full font-medium hover:bg-pink-accent transition-colors w-full md:w-auto justify-center shadow-md hover:shadow-lg"
            >
              <Mail size={18} />
              Email Me
            </a>
            
            <a 
              href="https://www.linkedin.com/in/binh-dao-hoang-thanh-850a59366/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-white border border-soft-border text-text-dark rounded-full font-medium hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors w-full md:w-auto justify-center shadow-sm"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>

            <a 
              href="https://instagram.com/sereniverse"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-white border border-soft-border text-text-dark rounded-full font-medium hover:border-pink-accent hover:text-pink-accent transition-colors w-full md:w-auto justify-center shadow-sm"
            >
              <Instagram size={18} />
              Instagram
            </a>

            <Link 
              to="/#projects"
              className="flex items-center gap-2 px-8 py-4 bg-cream-bg text-text-dark rounded-full font-medium hover:bg-soft-frame transition-colors w-full md:w-auto justify-center"
            >
              View Projects
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Contact Details Card */}
          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-soft-border shadow-sm inline-block w-full md:w-auto text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-bold mb-1">Email</p>
                <div className="flex items-center gap-3">
                  <span className="font-serif text-lg text-text-dark">{email}</span>
                  <button 
                    onClick={handleCopyEmail}
                    className="p-2 text-text-muted hover:text-pink-accent hover:bg-pink-accent/10 rounded-full transition-colors"
                    title="Copy Email"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
              
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-bold mb-1">Phone</p>
                <p className="font-serif text-lg text-text-dark">0987984425</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-bold mb-1">Location</p>
                <p className="font-serif text-lg text-text-dark">District 7, Ho Chi Minh City</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-bold mb-1">Instagram</p>
                <p className="font-serif text-lg text-text-dark">@serenieverse</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-bold mb-1">LinkedIn</p>
                <p className="font-serif text-lg text-text-dark truncate">
                  <a href="https://www.linkedin.com/in/binh-dao-hoang-thanh-850a59366/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0A66C2] transition-colors">
                    binh-dao-hoang-thanh-850a59366
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
