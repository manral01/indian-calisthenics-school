// ICS Online Group Training: live 40-minute group classes, Monday to Friday.
// Change prices, timings or the weekly plan here; the page reads everything from this file.
import type { FAQItem } from "./faq";

export const ONLINE = {
  path: "/online-group-training",
  name: "ICS Online Group Training",
  shortName: "Online Group Training",
  freeDemos: 3,
  whatsappText:
    "Hi, I'd like to book my 3 free demo sessions for the 40-minute online bodyweight workout.",
};

export const sessionParts = [
  { label: "Warm-up", minutes: 7, note: "Mobility and light movement to get joints and muscles ready" },
  { label: "Workout", minutes: 28, note: "The main training block for the day" },
  { label: "Cool-down", minutes: 5, note: "Stretching and slow breathing to recover" },
];

export const whoItsFor = [
  "Busy office workers with no time for the gym",
  "Founders and business owners who can't step out to train",
  "Total beginners: no fitness experience needed",
  "Anyone who wants discipline and a fixed daily routine",
];

export const quickFacts = [
  ["40 min", "per session"],
  ["Mon–Fri", "5 days a week"],
  ["AM & PM", "morning and evening batches"],
  ["Beginner", "friendly, no experience needed"],
] as const;

export const howItWorks = [
  {
    title: "Book your free demos",
    text: "Message us on WhatsApp. Your first 3 sessions are free.",
  },
  {
    title: "Try 3 live classes",
    text: "Join any 3 classes, morning or evening, and see how it feels.",
  },
  {
    title: "Join, and the demos count",
    text: "If you join, your 3 demo sessions are counted as part of your program. Nothing is wasted.",
  },
  {
    title: "Train live, 5 days a week",
    text: "A coach leads you live, checks your form on camera and moves you up as you get stronger.",
  },
];

export interface DayPlan {
  day: string;
  short: string;
  focus: string;
  goal: string;
  warmup: string[];
  workout: { name: string; beginner: string; intermediate: string; dose: string }[];
  workoutFormat: string;
  cooldown: string[];
}

export const weekPlan: DayPlan[] = [
  {
    day: "Monday",
    short: "Mon",
    focus: "Upper body: push and pull",
    goal: "Build pushing and pulling strength with clean, controlled reps.",
    warmup: ["Arm and wrist circles", "Cat-cow", "Scapula push-ups", "Plank shoulder taps", "Inchworm to plank"],
    workoutFormat: "4 rounds · 30 sec rest between moves · 90 sec between rounds",
    workout: [
      { name: "Push-up", beginner: "Knee or incline push-up", intermediate: "Full push-up, 2 sec down", dose: "8–12 reps" },
      { name: "Row", beginner: "Table row, knees bent", intermediate: "Table row, legs straight, or pull-up", dose: "8–10 reps" },
      { name: "Pike push-up", beginner: "Pike hold, 20 sec", intermediate: "Pike push-up", dose: "8 reps" },
      { name: "Reverse snow angels", beginner: "Arms only", intermediate: "2 sec hold at top", dose: "10–15 reps" },
    ],
    cooldown: ["Chest stretch", "Lat stretch", "Child's pose", "Slow breathing"],
  },
  {
    day: "Tuesday",
    short: "Tue",
    focus: "Legs and core",
    goal: "Strong legs, stable core and happier hips for people who sit all day.",
    warmup: ["Leg swings", "Hip circles", "Slow squats", "Glute bridges", "Dead bug"],
    workoutFormat: "Legs: 3 rounds · Core: 3 rounds of 30 sec on, 15 sec off",
    workout: [
      { name: "Squat", beginner: "Chair squat", intermediate: "Squat, 3 sec down", dose: "12–15 reps" },
      { name: "Reverse lunge", beginner: "Hold a chair", intermediate: "Free reverse lunge", dose: "8–10 each leg" },
      { name: "Glute bridge", beginner: "Two legs", intermediate: "Single leg", dose: "10–15 reps" },
      { name: "Hollow hold", beginner: "Knees bent", intermediate: "Arms overhead", dose: "30 sec" },
      { name: "Side plank", beginner: "On knees", intermediate: "Full side plank", dose: "30 sec" },
    ],
    cooldown: ["Quad stretch", "Hamstring stretch", "Figure-4 hip stretch", "Spinal twist"],
  },
  {
    day: "Wednesday",
    short: "Wed",
    focus: "Skills + upper body",
    goal: "Learn handstand, crow and L-sit while fresh, then add light strength.",
    warmup: ["Wrist prep", "Wall slides", "Plank to down dog", "Scapula push-ups", "Hollow rocks"],
    workoutFormat: "Skills: 16 min, short sets with full rest · Strength: 3 rounds",
    workout: [
      { name: "Handstand", beginner: "Wall walk or feet-on-chair pike hold", intermediate: "Chest-to-wall hold", dose: "4 × 15–30 sec" },
      { name: "Crow pose", beginner: "Toes light on the floor", intermediate: "Full crow hold", dose: "4 × 5–15 sec" },
      { name: "L-sit", beginner: "Tuck sit, feet touching", intermediate: "Tuck L-sit, feet up", dose: "4 × 10–20 sec" },
      { name: "Diamond push-up", beginner: "On knees", intermediate: "Full", dose: "6–10 reps" },
      { name: "Row", beginner: "Towel row", intermediate: "Table row, legs straight", dose: "10–12 reps" },
    ],
    cooldown: ["Wrist stretches", "Shoulder stretch", "Thread the needle", "Forward fold"],
  },
  {
    day: "Thursday",
    short: "Thu",
    focus: "Endurance",
    goal: "Build stamina with a full-body circuit. Keep moving at your own pace.",
    warmup: ["Light jog in place", "Jumping jacks", "Arm circles", "Squats", "High knees"],
    workoutFormat: "4 rounds · 40 sec work, 20 sec rest · 1 min between rounds",
    workout: [
      { name: "Burpee", beginner: "Step-back, no jump", intermediate: "Full burpee", dose: "40 sec" },
      { name: "Mountain climbers", beginner: "Hands on chair", intermediate: "Fast, on floor", dose: "40 sec" },
      { name: "Squat", beginner: "Bodyweight squat", intermediate: "Jump squat", dose: "40 sec" },
      { name: "Push-up", beginner: "Knee or incline", intermediate: "Full push-up", dose: "40 sec" },
      { name: "Skaters", beginner: "Step side to side", intermediate: "Jump side to side", dose: "40 sec" },
      { name: "Plank", beginner: "On knees", intermediate: "With shoulder taps", dose: "40 sec" },
    ],
    cooldown: ["Slow walk and breathing", "Quad and hamstring stretch", "Chest stretch", "Child's pose"],
  },
  {
    day: "Friday",
    short: "Fri",
    focus: "Upper body: push and pull",
    goal: "New moves for the same muscles, with a fun ladder to finish the week.",
    warmup: ["Arm and wrist circles", "Cat-cow", "Scapula push-ups", "Plank shoulder taps", "Inchworm to plank"],
    workoutFormat: "Ladder 1-2-3-4-5-4-3-2-1 · then 3 strength rounds",
    workout: [
      { name: "Push-up + row ladder", beginner: "Incline push-up + towel row", intermediate: "Full push-up + table row", dose: "25 of each" },
      { name: "Chair dips", beginner: "Knees bent", intermediate: "Legs straight", dose: "8–12 reps" },
      { name: "Chin-up or row", beginner: "Towel row, palms up", intermediate: "Chin-up or underhand table row", dose: "6–12 reps" },
      { name: "Superman hold", beginner: "Arms by sides", intermediate: "Arms overhead", dose: "20–30 sec" },
    ],
    cooldown: ["Chest stretch", "Triceps stretch", "Lat stretch", "Child's pose"],
  },
];

export const equipment = [
  "About 2 m × 2 m of clear floor",
  "A yoga mat",
  "A sturdy chair and a sturdy table",
  "A towel (for towel rows)",
  "A wall for handstand practice",
  "Pull-up bar: optional, we give swaps",
];

export const progression = [
  { week: "Week 1", title: "Learn the moves", text: "Focus on form. Most people start with the beginner version." },
  { week: "Week 2", title: "Add reps", text: "+2 reps per move or +5 sec on holds." },
  { week: "Week 3", title: "Level up", text: "Hit the top reps with good form? Move to the intermediate version." },
  { week: "Week 4", title: "Test week", text: "Max push-ups, holds and circuit scores. See how far you've come." },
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

export const onlineFaqs: FAQItem[] = [
  {
    question: "How long is each online class?",
    answer:
      "Every class is 40 minutes: a 7-minute warm-up, a 28-minute workout and a 5-minute cool-down. It fits easily before or after office hours.",
  },
  {
    question: "Do I need any equipment?",
    answer:
      "No gym is needed. You need a mat, a sturdy chair, a sturdy table and a towel. A pull-up bar is optional: we show table rows and towel rows instead.",
  },
  {
    question: "I've never worked out before. Is this for me?",
    answer:
      "Yes. The workout is military-style in discipline, not in difficulty. It's built for total beginners: every exercise has an easy version, and the coach tells you which one to pick.",
  },
  {
    question: "Is this calisthenics?",
    answer:
      "Yes. It's bodyweight training, which is what calisthenics means: push-ups, squats, rows, planks and more, using only your body. No machines, no weights.",
  },
  {
    question: "How do the free demo sessions work?",
    answer:
      "Your first 3 sessions are free. If you join, those 3 sessions are counted as part of your program.",
  },
  {
    question: "What if I miss a class?",
    answer:
      "You can join the other batch the same day: if you miss the morning class, join the evening one.",
  },
  {
    question: "What platform do you use?",
    answer:
      "Classes run live on a video call. We send the link on WhatsApp after you book. Keep your camera on so the coach can check your form.",
  },
];
