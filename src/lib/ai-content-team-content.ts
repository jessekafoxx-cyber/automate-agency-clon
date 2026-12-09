// Content for the /ai-content-team service page.
// Reuses the project's existing avatar set for testimonial faces.

import { IMG } from "@/lib/site-content";

export const TEAM_TITLE = "AI Content Team: Short-form content that gets you seen | Subtasks.ai";
export const TEAM_DESCRIPTION =
  "Subtasks.ai runs an AI content team that plans, produces, and posts short-form video and creator-style ads for your offers — then reports on every view, follower, and sale each week.";

// Filled in by the route with generated hero + grid visuals.
export const TEAM_IMG = {
  heroPhone: "",
  contentGrid: "",
} as const;

export const METRICS = [
  { stat: "212K", label: "followers in 6 months", prefix: "", suffix: "" },
  { stat: "41", label: "orders from a single Reel", prefix: "", suffix: "" },
  { stat: "3.2×", label: "ROAS on creator-style ads", prefix: "", suffix: "" },
  { stat: "100K", label: "subscribers in 120 days", prefix: "", suffix: "" },
] as const;

export const SERVICES = [
  {
    title: "Content planning",
    body: "We map a month of short-form content around one offer — angles, hooks, and posting cadence built from your sales questions and customer language.",
    tag: "Strategy",
    accent: "mint",
  },
  {
    title: "Short-form video",
    body: "AI spokesperson videos and edited clips turned around weekly. You approve the scripts; the team produces the cuts.",
    tag: "Production",
    accent: "peach",
  },
  {
    title: "Creator-style ads",
    body: "Native-feeling ad creative that outperforms studio shoots at a fraction of the cost, with variations ready to test.",
    tag: "Paid social",
    accent: "lilac",
  },
  {
    title: "Scheduling & posting",
    body: "Posts go out on a consistent cadence across the platforms that matter for your offer. Nothing waits on you to hit publish.",
    tag: "Distribution",
    accent: "sky",
  },
  {
    title: "Hook & angle testing",
    body: "Every week we review which hooks held attention and double down on the angles that moved people toward a sale.",
    tag: "Optimization",
    accent: "mint",
  },
  {
    title: "Weekly reporting",
    body: "One report each Monday: views, followers, and the sales tied back to the content that produced them.",
    tag: "Reporting",
    accent: "peach",
  },
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "We take the brief",
    body: "Send the offer you want promoted and any examples of your voice. We turn it into a content plan with hooks and angles worth testing.",
  },
  {
    step: "02",
    title: "The AI team produces",
    body: "Scripts, spokesperson videos, and edits are drafted and queued. You review what customers will see before anything posts.",
  },
  {
    step: "03",
    title: "We post on cadence",
    body: "Content goes out on a consistent schedule across your platforms. Ads launch with the variations we want to test.",
  },
  {
    step: "04",
    title: "You get a Monday report",
    body: "Views, followers, and sales tied back to the content that produced them — plus what we're doubling down on next week.",
  },
] as const;

export const REPORT_ROWS = [
  { label: "Reels posted", value: "12", delta: "+3 vs last week" },
  { label: "Total views", value: "184K", delta: "+62%" },
  { label: "New followers", value: "3,210", delta: "+1,140" },
  { label: "Orders attributed", value: "41", delta: "from one Reel" },
] as const;

export const REPORT_NOTES = [
  "Hook “we tested 5 mascaras” held 78% retention — doubling down next week.",
  "Creator-style ad variant B beat studio creative on ROAS at a third of the cost.",
  "Tuesday 6pm slot outperformed — moving the weekly drop there permanently.",
] as const;

export const COMPARE = [
  {
    label: "Who does the work",
    team: "An AI content team run by an operator on our side.",
    agency: "A content agency with a roster of humans to coordinate.",
  },
  {
    label: "Turnaround",
    team: "Weekly. Scripts, cuts, and posts on a set cadence.",
    agency: "Project-based. Each batch waits in a production queue.",
  },
  {
    label: "Cost",
    team: "A fraction of studio shoots and retainers.",
    agency: "Studio time, talent fees, and a monthly retainer.",
  },
  {
    label: "Reporting",
    team: "One report every Monday tied back to sales.",
    agency: "A monthly deck, often without revenue attribution.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Priya Nair",
    role: "Founder · @halcyonskin",
    platform: "TikTok · Halcyon Skin",
    stat: "212K",
    statLabel: "followers in 6 months",
    quote:
      "We went from 8.4K to 212K followers in six months, and we finally know which videos actually sell.",
    face: IMG.hana,
  },
  {
    name: "Elena Ruiz",
    role: "Founder · @bramblecoffee",
    platform: "Instagram · Bramble Coffee",
    stat: "41",
    statLabel: "orders from one Reel",
    quote:
      "Three Reels a week that actually sell. Our best month on Instagram was 41 orders from a single video.",
    face: IMG.francesca,
  },
  {
    name: "Jordan Hale",
    role: "Head of Growth · @formafitness",
    platform: "YouTube · Forma Fitness",
    stat: "100K",
    statLabel: "subscribers in 120 days",
    quote:
      "Zero to 100K subscribers in four months. The weekly report tells us exactly which hooks to double down on.",
    face: IMG.alex,
  },
  {
    name: "Sam Okafor",
    role: "Founder · @juniperandco",
    platform: "LinkedIn · Juniper & Co",
    stat: "$180K",
    statLabel: "pipeline from DMs",
    quote:
      "I film for an hour on Monday. Three of our biggest deals this year started in my LinkedIn DMs.",
    face: IMG.jonathan,
  },
  {
    name: "Maya Chen",
    role: "Head of Brand · @marlowfootwear",
    platform: "Instagram · Marlow Footwear",
    stat: "3.2×",
    statLabel: "ROAS on creator ads",
    quote:
      "Creator ads beat our studio shoots on ROAS at a third of the cost, so we moved half the shoot budget.",
    face: IMG.hana,
  },
] as const;

export const FAQS = [
  {
    q: "What does the AI content team actually produce?",
    a: "Short-form video — AI spokesperson videos, edited clips, and creator-style ad creative — plus the scripts, hooks, and posting schedule behind them. You approve what customers see before it goes live.",
  },
  {
    q: "Do I need to film anything myself?",
    a: "No. We can produce content without you on camera using AI spokesperson video and your existing assets. If you want to film, an hour a week is enough — we handle the rest.",
  },
  {
    q: "Which platforms do you post to?",
    a: "The platforms that matter for your offer — typically Instagram, TikTok, YouTube Shorts, and LinkedIn. We set the cadence and post on a consistent schedule.",
  },
  {
    q: "How do you tie content to sales?",
    a: "Every Monday report attributes views, followers, and orders back to the content that produced them, so you can see what's working and where to double down.",
  },
  {
    q: "How is this different from a content agency?",
    a: "An AI content team produces weekly at a fraction of the cost, without studio time or talent fees. You get a faster turnaround and revenue attribution in every report.",
  },
  {
    q: "How do I get started?",
    a: "Book a fit call. We look at your offer and current content, then recommend whether this belongs in an AI Work Sprint or under an AI Operations Manager.",
  },
] as const;
