// ICS Online Group Training: live 40-minute bodyweight classes, Monday to Friday.
// Change prices, timings, quiz questions or the weekly overview here; the page reads everything from this file.
import type { FAQItem } from "./faq";

export const ONLINE = {
  path: "/online-group-training",
  name: "ICS Online Group Training",
  shortName: "Online Group Training",
  freeDemos: 3,
};

/** CalisthenicsHQ database (same one the staff app and /pay page use). Publishable key, safe in the browser. */
export const LEADS_API = {
  url: "https://edfpofbtesqpchskctre.supabase.co/rest/v1/rpc/submit_online_lead",
  key: "sb_publishable_itBgWy2b4ISFL4UNnCVyaw_dAJ3sBVJ",
};

export const sessionParts = [
  { label: "Warm-up", minutes: 7, note: "Wake up the joints and get the body ready" },
  { label: "Workout", minutes: 28, note: "The main training block for the day" },
  { label: "Cool-down", minutes: 5, note: "Stretch, breathe and recover" },
];

export const quickFacts = [
  ["40 min", "per session"],
  ["Mon–Fri", "5 days a week"],
  ["AM & PM", "morning and evening batches"],
  ["Beginner", "friendly, no experience needed"],
] as const;

export const audience = [
  { icon: "💼", title: "Busy office goers", text: "Long hours and no time for the gym? Train live before or after work." },
  { icon: "🚀", title: "Founders and business owners", text: "Can't step out to train? 40 focused minutes from home keeps you sharp." },
  { icon: "🏡", title: "Moms at home", text: "Fit a workout around home and family, without leaving the house." },
  { icon: "🌱", title: "Total beginners", text: "Never trained before? Every move has an easy version. We start where you are." },
];

export const howItWorks = [
  { title: "Answer 7 quick questions", text: "Takes under a minute. It helps your coach plan for you." },
  { title: "Try 3 free classes", text: "Join any 3 live classes, morning or evening." },
  { title: "Join, and the demos count", text: "If you join, your 3 free sessions are counted as part of your plan." },
  { title: "Train live, 5 days a week", text: "A coach leads you live, checks your form on camera and moves you up as you get stronger." },
];

export const weekOverview = [
  { day: "Mon", focus: "Upper body", text: "Push and pull strength" },
  { day: "Tue", focus: "Legs and core", text: "Strong legs, stable core, healthier hips" },
  { day: "Wed", focus: "Skills + upper body", text: "Handstand, crow and L-sit basics" },
  { day: "Thu", focus: "Endurance", text: "Full-body circuit for stamina" },
  { day: "Fri", focus: "Upper body", text: "Push and pull, with a fun finisher" },
];

export const equipment = [
  "About 2 m × 2 m of clear floor",
  "A yoga mat",
  "A sturdy chair and table",
  "A towel",
  "Phone or laptop with a camera",
];

export const progression = [
  { week: "Week 1", title: "Learn the moves", text: "Focus on form at a comfortable pace." },
  { week: "Week 2", title: "Build up", text: "A little more each session." },
  { week: "Week 3", title: "Level up", text: "Ready? Move to harder versions." },
  { week: "Week 4", title: "Test week", text: "See how far you've come." },
];

export interface OnlinePlan {
  id: string;
  name: string;
  price: string;
  per: string;
  note: string;
  popular?: boolean;
}

export const onlinePlans: OnlinePlan[] = [
  { id: "monthly", name: "Monthly", price: "₹4,444", per: "/month", note: "20 live sessions a month" },
  { id: "quarterly", name: "Quarterly", price: "₹11,111", per: "/3 months", note: "Save ₹2,221", popular: true },
  { id: "half-yearly", name: "Half-yearly", price: "₹22,222", per: "/6 months", note: "Save ₹4,442" },
];

// ─── Booking quiz ────────────────────────────────────────────────────────────
export type QuizField =
  | "persona"
  | "goal"
  | "fitness_level"
  | "preferred_time"
  | "days_per_week"
  | "health"
  | "plan_interest";

export interface QuizQuestion {
  field: QuizField;
  /** Label used in the WhatsApp message */
  label: string;
  question: string;
  options: string[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    field: "persona",
    label: "I am",
    question: "First, who are you?",
    options: ["Founder / business owner", "Corporate professional", "Mom at home", "Student", "Something else"],
  },
  {
    field: "goal",
    label: "Main goal",
    question: "What's your main goal?",
    options: [
      "Lose weight",
      "Get stronger and toned",
      "Fix back or neck pain from sitting",
      "More energy and stamina",
      "Learn calisthenics skills",
    ],
  },
  {
    field: "fitness_level",
    label: "Activity level",
    question: "How active are you right now?",
    options: ["Not active at all", "I walk or play sometimes", "I work out 1–2 times a week", "I work out regularly"],
  },
  {
    field: "preferred_time",
    label: "Preferred batch",
    question: "Which batch suits you?",
    options: ["Morning", "Evening", "Either is fine"],
  },
  {
    field: "days_per_week",
    label: "Days per week",
    question: "How many days a week can you train?",
    options: ["3 days", "4 days", "5 days (Mon–Fri)"],
  },
  {
    field: "health",
    label: "Health / injury",
    question: "Any injury or health issue we should know about?",
    options: ["No, all good", "Back or neck pain", "Knee or joint pain", "Something else, I'll tell the coach"],
  },
  {
    field: "plan_interest",
    label: "Plan",
    question: "Which plan are you interested in?",
    options: [...onlinePlans.map((p) => `${p.name} ${p.price}`), "I'll decide after the free demos"],
  },
];

export const onlineFaqs: FAQItem[] = [
  {
    question: "How long is each online class?",
    answer:
      "Every class is 40 minutes: a 7-minute warm-up, a 28-minute workout and a 5-minute cool-down. It fits easily before or after work, or around home and family.",
  },
  {
    question: "Do I need any equipment?",
    answer: "No gym is needed. A mat, a sturdy chair, a sturdy table and a towel are enough. A pull-up bar is optional.",
  },
  {
    question: "I've never worked out before. Is this for me?",
    answer:
      "Yes. The workout is military-style in discipline, not in difficulty. It's built for total beginners: every exercise has an easy version, and the coach tells you which one to pick.",
  },
  {
    question: "Is this calisthenics?",
    answer:
      "Yes. It's bodyweight training, which is what calisthenics means: you train with your own body, no machines and no weights.",
  },
  {
    question: "How do the free demo sessions work?",
    answer: "Your first 3 sessions are free. If you join, those 3 sessions are counted as part of your plan.",
  },
  {
    question: "What if I miss a class?",
    answer: "You can join the other batch the same day: if you miss the morning class, join the evening one.",
  },
  {
    question: "What platform do you use?",
    answer:
      "Classes run live on a video call. We send the link on WhatsApp after you book. Keep your camera on so the coach can check your form.",
  },
];
