import { CALENDLY_URL } from "@/lib/site-content";

export const W2_TITLE = "AI Operations for Business Owners | Automation Agency";
export const W2_DESCRIPTION =
  "Set up AI to take on your marketing, sales and admin work. Learn to run it with our help, or have our team run it for you.";

export const W2_QUOTES = [
  "Everything has to go through me.",
  "There's stuff everywhere I look.",
  "I just got pulled back in again.",
  "I've paid three or four people for video editing.",
  "I never get a day off.",
  "Anything web or automation gives me a headache.",
];

export const W2_AUDIENCES = [
  "Coaches",
  "Agencies",
  "Service businesses",
  "Trades",
  "Health practitioners",
  "Ecommerce brands",
];

export const W2_BRIEF = [
  "Yesterday's video cut into four short clips",
  "This week's posts scheduled",
  "Ads reviewed, best one given more budget",
  "Newsletter drafted in your voice",
  "Last week's leads followed up",
];

export const W2_MONDAY_NOW = [
  "Cut last week's video",
  "Post on socials",
  "Check the ads",
  "Send the newsletter",
  "Fix the mobile site",
  "Chase last week's leads",
];

export const W2_MONDAY_AI = [
  "Video edited, captioned and posted",
  "Ads checked and adjusted",
  "Newsletter written in your voice",
  "Leads followed up",
];

export const W2_STEPS = [
  {
    title: "Train it",
    body: "On your offers, your customers and how you talk, so the work sounds like you.",
  },
  {
    title: "Connect it",
    body: "To your email, your calendar and the tools you already use.",
  },
  {
    title: "Put it to work",
    body: "One AI employee at a time. You run it with us beside you, or our team runs it for you.",
  },
];

export const W2_SERVICES = [
  { title: "Content and video", body: "Record once. We edit, caption and post it." },
  { title: "Paid ads", body: "Meta and Google campaigns built, watched and adjusted." },
  {
    title: "Website and SEO",
    body: "Pages built and set up to be found on Google and in AI search.",
  },
  { title: "Email and funnels", body: "Newsletters, follow-ups and landing pages." },
  { title: "Design", body: "Graphics, PDFs and slide decks that match your brand." },
  { title: "YouTube and LinkedIn", body: "Titles, thumbnails and posting, handled." },
  { title: "Sales follow-up", body: "New leads answered and chased on time." },
  { title: "Back-office jobs", body: "The tasks you'd hand a VA, set up to run on their own." },
];

export const W2_WAYS = {
  sprint: {
    tag: "Fixed scope",
    who: "We build it, you run it",
    name: "AI Work Sprints",
    body: "We set up AI around one project: a sales page, a batch of videos or an onboarding flow. You get the finished setup and a walkthrough for your team.",
    fit: "you can say what needs to be ready and by when.",
    price: "Priced per project",
    note: "Agreed in writing before any work starts.",
    cta: "See AI Work Sprints",
    href: "/ai-work-sprints",
  },
  ops: {
    tag: "Done for you",
    who: "We run it for you",
    name: "AI Operations Manager",
    body: "An operator from our team runs the AI side of your marketing and operations week to week, and brings you only the decisions that need you.",
    fit: "you want it handled without learning new tools, with one person to call.",
    price: "$577 USD a week",
    note: "Billed monthly at $2,500 USD.",
    cta: "See AI Operations Manager",
    href: "/ai-operations-manager",
  },
};

export const W2_STORY_TABS = [
  {
    key: "own",
    label: "Running their own AI",
    quote: "[Client quote goes here. Add a real owner's words and their permission to use them.]",
    by: "Client name, business type",
  },
  {
    key: "dfy",
    label: "Handed the work to us",
    quote: "[Client quote goes here. Add a real owner's words and their permission to use them.]",
    by: "Client name, business type",
  },
] as const;

export const W2_STATS = [
  { value: "2014", label: "The year we started." },
  { value: "750,000+", label: "Tasks done by hand, then by AI." },
  { value: "1,000+", label: "Businesses served." },
];

export const W2_NEXT = [
  {
    title: "Join the $97 workshop",
    body: "Set up your first AI employee in 3 hours, with live Q&A.",
    href: "/workshop",
    accent: true,
  },
  {
    title: "Read client stories",
    body: "See the owners we've worked with and what changed for them.",
    href: "/customers",
    accent: false,
  },
  {
    title: "Book a call",
    body: "Tell us what you want off your plate and we'll tell you which way suits.",
    href: CALENDLY_URL,
    accent: false,
  },
];

export const W2_FAQS = [
  {
    q: "What does Automation Agency do?",
    a: "We use AI to take marketing, sales and admin work off your plate. You can learn to run it yourself with our help, or have someone on our team run it for you.",
  },
  {
    q: "Should I hire a virtual assistant or use AI?",
    a: "AI can now handle much of what a VA does, and it works in minutes. It still needs someone to brief it, check the output and fix mistakes. If you want to be that person, we'll teach you. If not, we'll do it for you.",
  },
  {
    q: "Can the AI sound like me?",
    a: "Yes. The first thing we set up is what the AI needs to know: your offers, your customers and how you talk. That's why the emails and posts it writes sound like you.",
  },
  {
    q: "Is it safe to connect AI to my email and files?",
    a: "You decide what it can read and what it can do. We set it up to draft and to ask before it acts. It starts with small permissions, and you widen them as you trust it.",
  },
  {
    q: "How much does it cost?",
    a: "AI Work Sprints are priced per project and agreed before work begins. The AI Operations Manager is $577 USD a week, billed monthly at $2,500 USD. The workshop is $97 USD.",
  },
  {
    q: "Do you work with businesses outside Australia?",
    a: "Yes. We price in USD and work with owners in Australia, the United States, New Zealand and elsewhere.",
  },
];
