export interface DeckSlide {
  id: string;
  title: string;
  poster: string;
  tagline: string;
  trailer: string;
  summary: string;
  cta: string;
}

export const deck: DeckSlide[] = [
  {
    id: "problem",
    title: "Death by Sales Cycle",
    poster: "/src/assets/problem-poster.jpg",
    tagline: "Deals die of old age.",
    trailer: "/vid/{{PROBLEM_TRAILER}}.mp4",
    summary: "Enterprise sales cycles average 6 months. By month 3, deals start losing momentum. By month 6, they're DOA. The longer a deal stays open, the less likely it closes.",
    cta: "See Solution",
  },
  {
    id: "solution", 
    title: "CASEE: Revenue's AI Commander",
    poster: "/src/assets/solution-poster.jpg",
    tagline: "Tactical precision meets revenue execution.",
    trailer: "/vid/{{SOLUTION_TRAILER}}.mp4",
    summary: "CASEE analyzes deal patterns, predicts bottlenecks, and deploys targeted interventions. Think of it as having a revenue operations genius who never sleeps.",
    cta: "See Market",
  },
  {
    id: "market",
    title: "The $50B Revenue Operations Market",
    poster: "/src/assets/market-poster.jpg", 
    tagline: "Every enterprise is bleeding revenue velocity.",
    trailer: "/vid/{{MARKET_TRAILER}}.mp4",
    summary: "Revenue Operations is the fastest-growing function in enterprise tech. 87% of companies plan to increase RevOps investment in 2024. We're targeting the automation layer.",
    cta: "See Traction",
  },
  {
    id: "traction",
    title: "Early Wins That Count",
    poster: "/src/assets/traction-poster.jpg",
    tagline: "Real customers, real results.",
    trailer: "/vid/{{TRACTION_TRAILER}}.mp4", 
    summary: "3 Fortune 500 pilots running. Average 40% reduction in sales cycle length. $2.3M in identified revenue acceleration in Q1 alone.",
    cta: "See Our Moat",
  },
  {
    id: "moat",
    title: "Network Effects + Data Compound", 
    poster: "/src/assets/moat-poster.jpg",
    tagline: "The more deals we see, the smarter we get.",
    trailer: "/vid/{{MOAT_TRAILER}}.mp4",
    summary: "Every customer interaction trains our models. Every successful intervention teaches us new patterns. We're building the definitive dataset of enterprise sales behavior.",
    cta: "See Business Model",
  },
  {
    id: "business-model",
    title: "SaaS + Success-Based Revenue",
    poster: "/src/assets/business-model-poster.jpg",
    tagline: "We win when our customers win.",
    trailer: "/vid/{{BUSINESS_MODEL_TRAILER}}.mp4",
    summary: "Base SaaS subscription + performance fees tied to measurable revenue acceleration. Our incentives are perfectly aligned with customer outcomes.",
    cta: "Meet the Team",
  },
  {
    id: "team", 
    title: "Revenue Athletes Meet AI Engineers",
    poster: "/src/assets/team-poster.jpg",
    tagline: "Built by people who've carried quota.",
    trailer: "/vid/{{TEAM_TRAILER}}.mp4",
    summary: "Founding team combines 40+ years of enterprise sales experience with deep AI expertise from Meta, Google, and Salesforce. We've lived the problem we're solving.",
    cta: "The Ask",
  },
  {
    id: "ask",
    title: "$10M Series A",
    poster: "/src/assets/ask-poster.jpg",
    tagline: "Scale the revenue revolution.",
    trailer: "/vid/{{ASK_TRAILER}}.mp4",
    summary: "18 months runway to scale our model across 50+ enterprise customers, expand our AI capabilities, and establish market leadership in revenue acceleration.",
    cta: "Join the Mission",
  },
];

export const heroContent = {
  title: "Meet CASEE—Revenue's Tactical Commander",
  subtitle: "Compressing 6-month cycles to 6 weeks.",
  trailer: "{{HERO_TRAILER_URL}}",
  ctaText: "Watch the Full Story"
};