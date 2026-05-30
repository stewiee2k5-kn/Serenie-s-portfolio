import spotifyVideo from "../../imports/SPOTIFY-1__1_.mp4";
import spotifyImg1 from "../../imports/01-cover.png";
import spotifyImg3 from "../../imports/03-big-idea.png";
import spotifyImg4 from "../../imports/04-persona.png";

import nutriImg1 from "../../imports/01-cover.jpg";
import nutriImg2 from "../../imports/02-table-of-contents.jpg";
import nutriImg3 from "../../imports/03-value-proposition.jpg";
import nutriImg4 from "../../imports/04-nutriaether-opportunity.jpg";
import nutriImg5 from "../../imports/05-customer-pain-points.jpg";
import nutriImg6 from "../../imports/06-strategic-objectives-website-execution.jpg";

import anneImg1 from "../../imports/01-cover-1.jpg";
import anneImg2 from "../../imports/02-table-of-contents-1.jpg";
import anneImg3 from "../../imports/03-purpose-section-divider.jpg";
import anneImg4 from "../../imports/04-purpose-aim-project.jpg";

import delonghiImg1 from "../../imports/01-cover-3.jpg";
import delonghiImg2 from "../../imports/02-table-of-content.jpg";
import delonghiImg3 from "../../imports/03-brand-section.jpg";
import delonghiImg4 from "../../imports/04-brand-overview.jpg";
import delonghiImg5 from "../../imports/05-market-recap.jpg";

import earthDaySocialMockup from "../../imports/SOCIAL_POST_COMM2495_ASN03_Group02_Class01.png";
import earthDayBlogScreenshot from "../../imports/BLOG_POST_COMM2495_ASN03_Group02_Class01.jpg";

export const projects = [
  {
    id: "spotify",
    title: "Spotify, Music That Moves With You",
    category: "Creative Campaign",
    tags: ["Creative Campaign", "Storytelling", "TVC Concept"],
    summary: "A creative campaign showing how Spotify helps Gen Z process emotions through the right song at the right moment.",
    videoUrl: spotifyVideo,
    skills: ["Big idea development", "Storyboarding", "Creative concepting", "Video production"],
    caseStudy: {
      overview: "A creative campaign showing how Spotify helps Gen Z process emotions through the right song at the right moment.",
      role: "Creative Strategist & Concept Developer",
      projectType: "Creative Campaign, Storytelling, TVC Concept",
      problem: "Life feels emotionally flat without the right music. A scooter ride feels silent, a party feels awkward, and studying feels lonely.",
      audience: "Thanh Binh, 21, university student. Mood-driven and expressive. Uses music to control her mood. Shares playlists as part of her identity. Always multitasking through studying, commuting, working out, and scrolling. Wants every moment to feel cinematic and meaningful.",
      insight: "Spotify helps Gen Z move through emotions they cannot explain. In a quiet breakup moment, the right song turns the girl's numbness into release, showing Spotify as the soundtrack that moves with her mood.",
      strategy: "Show that Spotify understands the listener's mood and gives them the right song at the right moment, helping them move from emotional heaviness to quiet acceptance.",
      execution: "A Gen Z girl moves through an emotionally draining day and a breakup in silence, until Spotify and a song help her turn emotional numbness into a quiet moment of release.",
      deliverables: ["Storyboard", "Key Scenes", "Final TVC Concept Video"],
      keyMessage: "Spotify turns every mood into movement with the right song at the right moment.",
      headline: "Music that moves with you",
      reflection: "This project showcases my ability to turn a core demographic insight into a cinematic, emotion-driven storytelling campaign.",
      slides: [1, 2, 3],
      slideImages: [
        { title: "Cover slide", caption: "Project cover slide", image: spotifyImg1, pageNumber: 1 },
        { title: "Big Idea and Objectives", caption: "Spotify helps Gen Z move through emotions they cannot explain.", image: spotifyImg3, pageNumber: 2 },
        { title: "Persona", caption: "Understanding our core audience", image: spotifyImg4, pageNumber: 3 }
      ]
    }
  },
  {
    id: "nutriaether",
    title: "NutriAether E-commerce UX",
    category: "UX and E-commerce",
    tags: ["UX and E-commerce", "Digital Business Development", "Website Optimisation"],
    summary: "A digital business and e-commerce UX project for a guided supplement brand reducing choice overload.",
    skills: ["UX evaluation", "E-commerce planning", "Website optimisation", "Conversion funnel design"],
    caseStudy: {
      overview: "A digital business and e-commerce UX project for a guided supplement brand. The concept reduces choice overload and builds trust through personalised protocols, quiz-based recommendations, and conversion-focused website structure.",
      role: "UX Designer & Digital Strategist",
      projectType: "UX and E-commerce, Digital Business Development, Website Optimisation",
      problem: "The supplement market is large and growing, but many consumers still feel uncertain about selecting the right products. Vietnamese consumers are embracing active lifestyles, yet the market still has a trust gap because of counterfeit and substandard supplements.",
      audience: "Beginner-to-intermediate gym consumers who face confusing product choices, limited guidance, dosage uncertainty, stacking concerns, and safety worries.",
      insight: "NutriAether bridges the gap between supplement purchasing and execution. It sells guided essentials, not just products. (Performance nutrition meets personalised wellness guidance).",
      strategy: "Curated high-quality essential products, Personalised daily intake protocols, Evidence-based education, Visible safety signals.",
      execution: "Developed Interactive Protocol Quiz, Bundle Builder, Clinical Essentials product section, Clear ingredient panels, Third-party testing proof, and Verified reviews.",
      deliverables: ["Home", "Shop or Clinical Essentials", "Protocol Quiz", "Bundles or Bundle Builder", "About Us", "Product cards", "Filters", "Ratings", "Prices", "Add to Cart CTAs", "Quiz CTA", "Shop Essentials CTA"],
      keyMessage: "Performance nutrition meets personalised wellness guidance.",
      headline: "Guided Essentials, Not Just Products",
      reflection: "This project demonstrates my ability to blend UX design with e-commerce strategy to solve real business challenges like choice overload.",
      slides: [1, 2, 3, 4, 5, 6],
      slideImages: [
        { title: "Cover slide", caption: "NutriAether UX project cover", image: nutriImg1, pageNumber: 1 },
        { title: "Table of Contents", caption: "Document structure", image: nutriImg2, pageNumber: 2 },
        { title: "Value Proposition", caption: "Performance nutrition meets personalized wellness guidance", image: nutriImg3, pageNumber: 3 },
        { title: "NutriAether Opportunity", caption: "Market gap and business opportunity", image: nutriImg4, pageNumber: 4 },
        { title: "Customer Pain Points", caption: "Identifying key friction areas in purchasing", image: nutriImg5, pageNumber: 5 },
        { title: "Strategic Objectives and Website Execution", caption: "Core strategy mapped to execution", image: nutriImg6, pageNumber: 6 }
      ]
    }
  },
  {
    id: "anne-hill",
    title: "Anne Hill, Where Belonging Begins",
    category: "Communication Strategy",
    tags: ["Communication Strategy", "Integrated Campaign", "Education Marketing"],
    summary: "An integrated communication campaign designed to increase brand visibility, trust, and campus visit interest among expat parents.",
    skills: ["Audience research", "Positioning", "Campaign framework", "Copywriting"],
    caseStudy: {
      overview: "An integrated communication campaign for Anne Hill International School designed to increase brand visibility, trust, and campus visit interest among expat parents.",
      role: "Communication Strategist",
      projectType: "Communication Strategy, Integrated Campaign, Education Marketing",
      problem: "Many international schools communicate similar academic, curriculum, and facility-based claims. This makes it difficult for expat parents to identify which school will help their child feel safe, included, and connected.",
      audience: "Professional expat parents around 30 to 40 living in District 2 and nearby areas. Careful decision-makers who rely on word-of-mouth.",
      insight: "Expat parents want more than academics. They want a community where their children feel they belong, even when parents cannot always be there.",
      strategy: "Anne Hill can stand out as a small, community-driven, multicultural school where belonging is genuinely lived.",
      execution: "Child-led hero video, Open Day event, Children's drawing exhibition, Parent-focused Facebook content, PR articles, SEO content, Community seeding, Dual-perspective website concept.",
      deliverables: ["Campaign Framework", "Channel Mapping", "Content Strategy", "Campaign Artifacts", "KPI and Budget Plan"],
      keyMessage: "Where Belonging Begins",
      headline: "Where Belonging Begins",
      reflection: "Showcases my capability in empathy-driven communication strategy and translating deep parent insights into a full integrated campaign.",
      slides: [1, 2, 3, 4],
      slideImages: [
        { title: "Cover slide", caption: "Anne Hill campaign cover", image: anneImg1, pageNumber: 1 },
        { title: "Table of Contents", caption: "Document structure", image: anneImg2, pageNumber: 2 },
        { title: "Purpose Section", caption: "Purpose section divider", image: anneImg3, pageNumber: 3 },
        { title: "Purpose and Aim", caption: "Project goals and objectives", image: anneImg4, pageNumber: 4 }
      ]
    }
  },
  {
    id: "delonghi",
    title: "De'Longhi Vietnam Media Plan",
    category: "Media Planning",
    tags: ["Media Planning", "Brand Strategy", "Consumer Insight"],
    summary: "A media plan focused on increasing awareness, improving media strategy, and supporting conversion for premium coffee machines.",
    skills: ["Media planning", "Digital campaign planning", "Market analysis", "KPI planning"],
    caseStudy: {
      overview: "A media plan for De'Longhi Vietnam focused on increasing awareness, improving media strategy, and supporting conversion for premium coffee machines.",
      role: "Media Planner",
      projectType: "Media Planning, Brand Strategy, Consumer Insight",
      problem: "Low brand awareness in Vietnam compared with its global premium position, and a weak media strategy with limited local communication investment.",
      audience: "Age 30 to 44. Freelancers, office workers, and professionals. Middle to high income, 15M+ VND per month. Urban areas.",
      insight: "For Gen Y, a quality homemade coffee cup is a companion that supports daily tasks. They are tech-savvy, but unverified information makes them cautious. They research reviews, communities, and unboxing videos before purchasing.",
      strategy: "Raise brand awareness and refresh media strategy. Reach 55 to 65 percent awareness among target audience in 3 months. Drive 15 percent sales uplift.",
      execution: "OOH, Digital OOH, Sponsorship, Influencer marketing, Publisher media, Google Search, Social media, Online video, E-commerce, Livestream commerce, Retargeting.",
      deliverables: ["Media Strategy", "Media Plan", "Flighting and Weighting", "KPIs and Budget"],
      keyMessage: "Premium coffee machine positioning for the modern Vietnamese lifestyle.",
      headline: "Elevating the At-Home Café Experience",
      reflection: "Highlights my ability to develop comprehensive, data-driven media plans that balance brand awareness with performance metrics.",
      slides: [1, 2, 3, 4, 5],
      slideImages: [
        { title: "Cover slide", caption: "De'Longhi media plan cover", image: delonghiImg1, pageNumber: 1 },
        { title: "Table of Contents", caption: "Document structure", image: delonghiImg2, pageNumber: 2 },
        { title: "Brand Section", caption: "Brand overview section", image: delonghiImg3, pageNumber: 3 },
        { title: "Brand Overview", caption: "Premium coffee machines for modern lifestyle", image: delonghiImg4, pageNumber: 4 },
        { title: "Market Recap", caption: "Current state of the category", image: delonghiImg5, pageNumber: 5 }
      ]
    }
  },
  {
    id: "earth-day",
    title: "Earth Day 2026, Energy-Saving Communication Toolkit",
    category: "Professional Writing + Sustainability Communication",
    tags: ["Professional Writing", "Sustainability Communication", "Blog Writing", "Social Copywriting"],
    summary: "A professional writing project presenting two public-facing outputs: an Earth Day blog post and a Facebook social post about energy-saving behaviour.",
    skills: ["Professional writing", "Blog writing", "Social copywriting", "Audience insight", "Sustainability communication", "Content strategy", "Behaviour change communication", "Visual presentation"],
    isEarthDayTheme: true,
    caseStudy: {
      overview: "A professional writing and sustainability communication project that turns energy-saving research into two public-facing outputs: a feature-style Earth Day blog post and a Facebook social post about Gen Z’s digital carbon footprint.",
      role: "Writer & Content Strategist",
      projectType: "University project",
      problem: "Vietnamese Gen Z is aware of sustainability issues, but daily routines, comfort, family habits, and digital dependence make consistent energy-saving action difficult.",
      audience: "Young people care about the planet, but they need actions that feel realistic, personal, and easy to start.",
      insight: "Awareness is not action. Comfort competes with conservation. Control is not equal. The secret blind spot is digital dependence.",
      strategy: "Use two writing formats to make energy saving more relatable: The blog post uses family warmth and shared routines. The social post uses digital carbon footprint and Gen Z app habits.",
      execution: "I wrote one long-form blog post and one social media post.",
      deliverables: ["Blog Post", "Social Post"],
      keyMessage: "Energy saving should feel like a small act of care, for your family, your comfort, your budget, and the planet.",
      headline: "Turning research on Vietnamese Gen Z energy-saving habits into clear, emotional, and action-focused communication.",
      reflection: "This project helped me understand that sustainability communication works best when it feels close to daily life. The blog post connects energy saving with family warmth, while the social post makes digital carbon footprint visible through everyday app habits. Together, they show how writing can turn abstract environmental issues into actions people can understand and start today.",
      slideImages: [
        { 
          title: "Social Media Post", 
          caption: "A Facebook-style awareness post about Gen Z’s hidden digital carbon footprint and small actions to reduce digital energy waste.", 
          image: earthDaySocialMockup,
          pageNumber: 1
        },
        { 
          title: "Blog Post", 
          caption: "A feature-style blog post connecting household energy saving with family warmth, shared routines, and Earth Day 2026 action.", 
          image: earthDayBlogScreenshot,
          pageNumber: 2
        }
      ]
    }
  }
];