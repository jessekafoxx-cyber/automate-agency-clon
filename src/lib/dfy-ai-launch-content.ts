const CDN = "https://vibe.filesafe.space/1796739051909256960/assets";

export const IMG = {
  heroPoster: `${CDN}/388f2a27-eb2c-47d6-ba30-8da3e5c35d74.png`,
  roleContent: `${CDN}/dfd8e4f1-93ce-4900-bb14-4e48c1de6a5f.png`,
  rolePrompt: `${CDN}/a3415055-506b-4f5f-9115-6c76117cf251.png`,
  roleAutomation: `${CDN}/ba3090cb-f81b-4ce6-baf5-6de18740df39.png`,
  studentA: `${CDN}/b8198943-b6aa-49d6-a667-1a2e3dbd2c6b.jpg`,
  studentB: `${CDN}/bf8d3e9d-c88c-4f44-aacd-95566c50fcf0.jpg`,
  studentC: `${CDN}/3dd18c4a-0915-4b62-8552-b1bf029bbbde.png`,
  studentD: `${CDN}/7465cc26-2643-4f51-9067-7bb5d27ccebd.png`,
  cooperAvatar: `${CDN}/9404288a-79ab-4a09-874c-7ce71a59a88a.png`,
  cooperFeatured: `${CDN}/56eeaa28-df1a-4f16-b225-a1881be43561.png`,
  instructor: `${CDN}/b82e26a4-2715-490a-bbd7-e0395c96ddad.png`,
  group: `${CDN}/78b381fa-0705-41b4-aea0-5b7c7bbd9291.png`,
  globe: `${CDN}/1f8f3ace-b9d1-4746-8ff0-92f2df811fec.png`,
  jackAvatar: `${CDN}/748f3ff2-1f50-40bb-a722-adba01c91cd9.jpg`,
  rubenAvatar: `${CDN}/79dac6b2-af42-4626-99ba-e7f9d6d49986.svg`,
  raynaAvatar: `${CDN}/4a068922-77f7-4c91-8910-164316e27838.svg`,
  cooperCardAvatar: `${CDN}/af3cf4fc-bdbd-42e4-858b-25edadfbe3cc.svg`,
  texture: `${CDN}/54b6732b-c569-4b55-9add-b21207edd535.png`,
  staff:
    "https://vibe.filesafe.space/1796739051909256960/assets/68fd24c2-e7c3-4420-991d-4abf6d432f94.png",
};

export const NAV = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "Reviews", href: "#reviews" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why us", href: "#why-choose-us" },
  { label: "FAQs", href: "#faqs" },
];

export const ROLES = [
  { title: "AI Content Strategist", img: IMG.roleContent },
  { title: "Prompt Engineer", img: IMG.rolePrompt },
  { title: "Automation Expert", img: IMG.roleAutomation },
];

export const STUDENT_AVATARS = [IMG.studentA, IMG.studentB, IMG.studentC, IMG.studentD];

export const PAIN_POINTS = [
  'Spending hours trying to "trick" the AI into giving you what you want.',
  "Your AI-generated content sounds robotic and lacks strategic depth.",
  "Worrying that your skills are becoming obsolete in the age of AI?",
  "Do you have a growing fear of being left behind?",
  "Are you overwhelmed by the sheer number of AI tools?",
  "Do you waste hours rewriting and tweaking prompts?",
];

export const OVERVIEW_POINTS = [
  {
    title: "PROMPT LIBRARY",
    desc: "Save 10+ Hours a Week with our Prompt Library of 200+ copy-paste-ready commands.",
  },
  {
    title: "ADVANCED METHODS",
    desc: "Master Advanced Techniques that 99% of users don't know, giving you a powerful competitive edge.",
  },
  {
    title: "STRATEGIC OUTPUT",
    desc: "Deliver Higher Quality Work by learning to use AI for deep strategic thinking, not just surface-level tasks.",
  },
];

export const CURRICULUM = [
  {
    week: "Week 01",
    title: "The Generative AI Landscape",
    lessons: [
      "Decoding the AI Alphabet: LLMs, GANs, & Beyond",
      "The Modern AI Toolkit: Choosing Your Model (ChatGPT vs. Claude vs. Gemini & More)",
      "Beyond Text: An Introduction to AI Image & Video Generation",
      "Thinking in Tokens: How AI Understands and Predicts Language",
      'Your First "Aha!" Moment: Generating Valuable Output in Under 5 Minutes',
    ],
  },
  {
    week: "Week 02",
    title: "The Anatomy of a Perfect Prompt",
    lessons: [
      "The Persona Pattern: How to Give Your AI a Job Title for Better Results",
      'The Power of Context: Providing the "Secret Sauce" That AI Needs',
      "Defining the Output: Mastering Format, Tone, and Constraints",
      "The Art of the Example: Guiding Your AI with Perfect Illustrations",
      "The R.A.F.T. Framework: Bringing It All Together for Repeatable Success",
      "Workshop: Deconstructing Great Prompts from the Real World",
    ],
  },
  {
    week: "Week 03",
    title: "Advanced Prompting Techniques",
    lessons: [
      "Zero-Shot vs. Few-Shot Prompting: From Simple Instructions to Mini Training Sessions",
      'Chain-of-Thought Prompting: Forcing the AI to "Show Its Work" for Better Logic',
      "Building Prompt Chains: How to Make AI Models Talk to Each Other",
      "The Art of Iteration: How to Analyze a Bad Output and Systematically Improve Your Prompt",
      "Unlocking Creativity with Temperature and Top-P Settings",
      "Project: Building a Multi-Step Research Assistant Prompt",
    ],
  },
  {
    week: "Week 04",
    title: "AI for Creativity & Content",
    lessons: [
      "The Ultimate Marketing Assistant: Generating Brand Voice Guides and Customer Personas.",
      "Workshop: Crafting a High-Converting Landing Page Copy from Scratch.",
      "The Content Engine: Brainstorming, Outlining, and Writing Blog Posts & Articles",
      "From Script to Screen: Using AI for Video Ideation, Scripts, and Storyboards",
      "Visualizing Ideas: A Primer on Crafting Effective Prompts for Midjourney & DALL-E",
      "Project: Develop a Full-Funnel Content Campaign for a Fictional Product",
    ],
  },
  {
    week: "Week 05",
    title: "AI for Productivity & Workflow",
    lessons: [
      "The AI Research Analyst: Summarizing Complex Documents, Papers, and Articles in Seconds",
      "Taming Your Inbox: Drafting Emails, Replies, and Follow-ups with AI",
      "The AI Data Wizard: Analyzing Spreadsheets, Identifying Trends, and Generating Insights",
      "Automating Your Workflow: Connecting AI Models to Your Everyday Apps (Zapier & IFTTT)",
      "Workshop: Building a Custom AI-Powered Meeting Assistant",
    ],
  },
  {
    week: "Week 06",
    title: "The Responsible AI Operator",
    lessons: [
      "The Hallucination Problem: Fact-Checking and Verifying AI Output",
      "Navigating Bias and Fairness in AI Models",
      "Copyright, Sourcing, and a Guide to Ethical AI Usage",
      "The Future of Work: How AI Will Reshape Industries and Your Career",
      "Your Lifelong Learning Plan: How to Stay on the Cutting Edge of AI",
      "Final Project: Developing and Presenting a Responsible AI Usage Policy for a Team",
    ],
  },
];

export const PARTNERS = [
  "LogoTech",
  "Bitwise",
  "BuildPro",
  "Nexora",
  "LogoTech",
  "Bitwise",
  "BuildPro",
  "Nexora",
];

export const RESULTS = [
  {
    title: "10+ Hours Saved Weekly",
    desc: "On average, students reclaim a full workday using AI-powered workflows.",
  },
  {
    title: "88% Career Acceleration",
    desc: "Graduates report promotions, raises, or new opportunities within 3 months.",
  },
  {
    title: "4.9/5 Course Rating",
    desc: "Consistently rated \u201cExcellent\u201d across thousands of verified reviews.",
  },
  {
    title: "92% Course Completion Rate",
    desc: "This industry-leading completion rate is a testament to our engaging curriculum.",
  },
  {
    title: "88% Career Acceleration",
    desc: "Graduates report promotions, raises, or new opportunities within 3 months.",
  },
  {
    title: "5+ Portfolio-Ready Projects",
    desc: "Graduate with a professional portfolio of over 5 completed projects.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Cooper Geidt",
    img: IMG.cooperCardAvatar,
    before: "I kept copying random prompts from Twitter threads, hoping one would finally work.",
    after:
      "\u201CI now have my own prompt system that consistently delivers high-quality outputs tailored to any project\u2014no more guesswork or rewrites.\u201D",
  },
  {
    name: "Ruben Gouse",
    img: IMG.rubenAvatar,
    before: "I kept copying random prompts from Twitter threads, hoping one would finally work.",
    after:
      "\u201CI now have my own prompt system that consistently delivers high-quality outputs tailored to any project\u2014no more guesswork or rewrites.\u201D",
  },
  {
    name: "Rayna Mango",
    img: IMG.raynaAvatar,
    before: "I kept copying random prompts from Twitter threads, hoping one would finally work.",
    after:
      "\u201CI now have my own prompt system that consistently delivers high-quality outputs tailored to any project\u2014no more guesswork or rewrites.\u201D",
  },
  {
    name: "Jack Cooper",
    img: IMG.jackAvatar,
    before: "I kept copying random prompts from Twitter threads, hoping one would finally work.",
    after:
      "\u201CI now have my own prompt system that consistently delivers high-quality outputs tailored to any project\u2014no more guesswork or rewrites.\u201D",
  },
];

export const PLANS = [
  {
    name: "Basic",
    price: "$169",
    desc: "Get ahead of the game by mastering generative AI.",
    features: [
      "Instant access to the full 6-week curriculum",
      "All future updates and bonus content included",
      "Private community access",
      "Certificate of completion",
      "Lifetime access",
    ],
    cta: "Enroll now for $169",
    sub: "or 3 payments of $50",
    popular: false,
  },
  {
    name: "All Access",
    price: "$459",
    desc: "Get ahead of the game by mastering generative AI.",
    features: [
      "Instant access to the full 6-week curriculum",
      "All future updates and bonus content included",
      "Private community access",
      "Certificate of completion",
      "Lifetime access + Bonuses",
    ],
    cta: "Enroll now for $459",
    sub: "or 3 payments of $149",
    popular: true,
  },
];

export const BONUSES = [
  "The 'AI for Productivity' Bundle ($99 Value)",
  "The Ultimate Prompt Library ($199 Value)",
  "Live Q&A Recordings Vault ($98 Value)",
];

export const FOR_YOU = [
  "You want to master AI for professional work",
  "You\u2019re tired of guessing what prompts to write",
  "You value practical skills over academic theory",
  "You need AI skills to stay ahead in your field",
  "You\u2019re ready to become your team\u2019s AI expert",
];

export const NOT_FOR_YOU = [
  "You want a free course with basic AI tips",
  "You prefer theory over practical application",
  "You dislike structured, step-by-step training",
  "You just want to explore AI without purpose",
  "You\u2019re seeking a math-heavy AI deep dive",
];

export const FAQS = [
  {
    q: "How much time do I need each week?",
    a: "A digital one-stop shop offering premium Framer & Figma templates, resources, and digital designs. Specializing in web design, we deliver stunning and functional UI/UX solutions for B2B and B2C brands looking to make a lasting impact.",
  },
  {
    q: "Do I need a tech or coding background?",
    a: "The CustomAccordion component is designed to make it easier for users to organize content like FAQs. With this component, you don\u2019t have to manually link each question and answer inside Framer. Instead, you can automatically generate as many questions and answers as you need by using a simple dropdown control\u2014making it perfect for users of all experience levels.",
  },
  {
    q: "What makes this better than free tutorials?",
    a: "Absolutely! With CustomAccordion, you have full control over design elements like the background color, border radius, fonts, icons, and more. This allows you to integrate the component seamlessly into your project while maintaining a consistent look with your overall design.",
  },
  {
    q: "Can I take a break if life gets busy?",
    a: "CustomAccordion is ideal for both beginners and experienced Framer users. If you\u2019re not familiar with Framer\u2019s inner workings, this component saves you time by automating the creation of questions and answers. For advanced users, it offers full customization options so you can tailor the design and functionality to meet your specific needs.",
  },
  {
    q: "Will I get all course updates for free?",
    a: "Yes, the CustomAccordion component is fully responsive and mobile-friendly. It works seamlessly on both desktop and mobile devices, ensuring that your content remains organized and easily accessible, no matter what platform your users are on.",
  },
];

export const ENROLL_FEATURES = [
  "6 Weeks of Career-Oriented Training",
  "Learn by Doing, Not Watching",
  "Lifetime Access with All Future Updates",
];

export const INSTRUCTOR_FEATURED = ["LogoTech", "Bitwise", "BuildPro", "Nexora"];

export const FOOTER_LINKS = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact us", href: "#contact" },
];
