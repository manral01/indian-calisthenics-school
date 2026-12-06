// Homepage sections in the Calisthenics Lab India style. All prices and timings
// come from trainingData.ts / programs.ts so the homepage, program pages and
// demo form always agree.
import { useRef, useState as useStateTabs } from "react";
import styled, { keyframes } from "styled-components";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Globe, MapPin, Star } from "lucide-react";
import { Link } from "../../router";
import { DemoLink } from "../DemoBooking";
import { trainingPrograms } from "../../data/trainingData";
import { faqData } from "../../data/faq";
import { business, phoneDisplay } from "../../data/business";
import googleReviews from "../../data/googleReviews.json";
import { FaqList } from "../ui";
import {
  Accordion,
  BodyText,
  CheckList,
  Ember,
  Features,
  Section,
  SectionHeading,
  Stack,
  Wrap,
  condensed,
  ember,
  emberButton,
  glass,
  edgeEmber,
} from "./kit";

const adult = trainingPrograms.calisthenics;
const kids = trainingPrograms.kids;
const slots = (t: { label: string }[]) => t.map((s) => s.label);

// ── Benefits: one point at a time, fading in and out ────────────────────────
const SKILLS = ["Mind-Muscle Connection", "Muscle Coordination", "Mobility", "Flexibility", "Strength", "Fat Loss", "Muscle Gain"];
const POINT_SECONDS = 2.6;
const pointFade = keyframes`
  0% { opacity: 0; transform: translateY(10px); }
  3% { opacity: 1; transform: none; }
  ${(100 / 7 - 3).toFixed(2)}% { opacity: 1; transform: none; }
  ${(100 / 7).toFixed(2)}% { opacity: 0; transform: translateY(-10px); }
  100% { opacity: 0; }
`;
const Points = styled.div`
  position: relative;
  height: 76px;
  border-block: 1px solid rgba(255, 255, 255, 0.08);
  background: ${({ theme }) => theme.colors.background};
  overflow: hidden;
  span {
    ${condensed};
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    font-size: clamp(1.6rem, 6vw, 2.2rem);
    letter-spacing: 0.2em;
    color: rgba(255, 255, 255, 0.9);
    opacity: 0;
    animation: ${pointFade} ${SKILLS.length * POINT_SECONDS}s linear infinite both;
  }
  b {
    font-weight: 400;
    color: ${({ theme }) => theme.colors.accent};
  }
  @media (prefers-reduced-motion: reduce) {
    span {
      animation: none;
    }
    span:first-child {
      opacity: 1;
    }
  }
`;
export const SkillsTicker = () => (
  <Points aria-label={SKILLS.join(", ")} role="img">
    {SKILLS.map((s, i) => (
      <span key={s} style={{ animationDelay: `${i * POINT_SECONDS}s` }} aria-hidden="true">
        <b>✦</b>
        {s}
        <b>✦</b>
      </span>
    ))}
  </Points>
);

// ── Plans & timings ─────────────────────────────────────────────────────────
const Ribbon = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 32px;
  i {
    display: none;
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.accent});
  }
  i:last-child {
    background: linear-gradient(270deg, transparent, ${({ theme }) => theme.colors.accent});
  }
  p {
    ${glass};
    ${condensed};
    margin: 0 auto;
    padding: 8px 28px 4px;
    border-radius: 999px;
    font-size: clamp(1.4rem, 5.5vw, 2.2rem);
    letter-spacing: 0.12em;
    white-space: nowrap;
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    i {
      display: block;
    }
    p {
      margin: 0 24px;
    }
  }
`;
const PlanTitle = styled.h2`
  ${condensed};
  text-align: center;
  color: white;
  line-height: 0.9;
  margin-bottom: 40px;
  > span:first-child {
    display: block;
    font-size: clamp(3.4rem, 15vw, 5.5rem);
  }
  > span:last-child {
    display: block;
    font-size: clamp(1.8rem, 8vw, 3rem);
    color: white;
  }
`;
const IntroText = styled.p`
  max-width: 40rem;
  margin: 0 auto;
  text-align: center;
  font-size: 1.05rem;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.78);
`;

export const PlansTimings = () => (
  <Section $glow id="intro" style={{ paddingBottom: 24 }}>
    <Wrap $w={760}>
      <Ribbon>
        <i />
        <p>
          Indian Calisthenics <Ember>School</Ember>
        </p>
        <i />
      </Ribbon>
      <PlanTitle>
        <span>Master Your Body</span>
        <span>
          &amp; Begin Your <Ember>Transformation</Ember>
        </span>
      </PlanTitle>
      <IntroText>
        Bodyweight training that builds real strength, mobility and confidence. Coach-led, beginner friendly, and
        now available online anywhere in the world or in person in Madhapur, Hyderabad.
      </IntroText>
    </Wrap>
  </Section>
);

// ── Why calisthenics ────────────────────────────────────────────────────────
export const Method = () => (
  <Section id="why-calisthenics">
    <Wrap>
      <SectionHeading eyebrow="The Method">
        Why <Ember>Calisthenics</Ember>
      </SectionHeading>
      <Stack>
        <Accordion index="01" title="The Calisthenics Advantage">
          <BodyText>
            True strength isn't about moving dead weight; it's about control over your own body. We don't chase
            numbers on a machine. We build strong, mobile, athletic bodies.
          </BodyText>
          <Features
            items={[
              { title: "Mind-Muscle Connection", desc: "Train your nervous system and muscles to fire together as one efficient unit." },
              { title: "Coordination & Balance", desc: "Build body awareness and stability that carries straight into everyday life." },
              { title: "Mobility & Flexibility", desc: "Get strong through a full range of motion, so your joints feel better, not worse." },
              { title: "The Byproduct", desc: "Fat loss, lean muscle and better posture come naturally as you learn the skills." },
            ]}
          />
        </Accordion>
        <Accordion index="02" title="Calisthenics vs Gym">
          <BodyText>
            In a gym, you train to look a certain way. At <Ember as="strong">{business.name}</Ember>, you learn about
            your body instead of machines: how to push, pull, hold and balance it. The look follows, and so does the
            confidence of knowing exactly what your body can do.
          </BodyText>
        </Accordion>
        <Accordion index="03" title="Built for Beginners">
          <BodyText>
            Most of our members start with zero calisthenics experience. Every exercise has an easier version, so you
            begin where you are, whether that's your first push-up or your first pull-up, and progress step by step
            with a coach watching your form.
          </BodyText>
        </Accordion>
      </Stack>
    </Wrap>
  </Section>
);

// ── Choose your training: online (worldwide) or offline (Hyderabad) ─────────
interface Option {
  tag: string;
  title: string;
  text: string;
  facts: string[];
  price: string;
  to: string;
  cta: string;
  featured?: boolean;
}
const ONLINE_OPTIONS: Option[] = [
  {
    tag: "Live group classes",
    title: "Online Group Training",
    text: "40-minute coach-led bodyweight sessions from home. Built for busy professionals, founders and moms.",
    facts: ["Mon–Fri · morning & evening batches", "Beginner friendly", "First 3 sessions free"],
    price: "From ₹4,444/month",
    to: "/online-group-training",
    cta: "See online group training",
    featured: true,
  },
  {
    tag: "1-on-1",
    title: "Online Personal Training",
    text: "Your own coach and a plan built around your goals, schedule and level, on live video calls.",
    facts: ["Personal plan and form checks", "Flexible timings", "Any time zone"],
    price: "₹15,000",
    to: "/training/personal-training",
    cta: "See personal training",
  },
];
const OFFLINE_OPTIONS: Option[] = [
  {
    tag: "Weekdays",
    title: "Group Training",
    text: "Coach-led adult batches at the academy, from first push-up to advanced skills.",
    facts: [
      `Mornings ${slots(adult.weekdaySession.morningTimings)[0]?.split(" – ")[0] ?? ""} – ${slots(adult.weekdaySession.morningTimings).at(-1)?.split(" – ")[1] ?? ""}`,
      `Evenings ${slots(adult.weekdaySession.eveningTimings)[0]?.split(" – ")[0] ?? ""} – ${slots(adult.weekdaySession.eveningTimings).at(-1)?.split(" – ")[1] ?? ""}`,
      "Monday to Friday",
    ],
    price: `${adult.weekdaySession.pricing[0]?.displayPrice ?? ""}/month`,
    to: "/training/calisthenics",
    cta: "Batches & fees",
    featured: true,
  },
  {
    tag: "Sat & Sun",
    title: "Weekend Group Sessions",
    text: "Can't make weekdays? Train with the group every Saturday and Sunday morning.",
    facts: [...slots(adult.weekendSession.morningTimings), "Saturday & Sunday"],
    price: `${adult.weekendSession.pricing[0]?.displayPrice ?? ""}/month`,
    to: "/training/calisthenics",
    cta: "Weekend details",
  },
  {
    tag: "1-on-1",
    title: "Personal Training",
    text: "Private sessions with a coach at the academy, planned around your goals.",
    facts: ["Your own coach", "Flexible timings", "Any level"],
    price: "On consultation",
    to: "/training/personal-training",
    cta: "Personal training",
  },
  {
    tag: "Kids 3+ · The Mighty Tribe",
    title: "Kids Batch",
    text: "Calisthenics, gymnastics and parkour for kids, in small coached groups.",
    facts: [
      `Weekdays ${slots(kids.weekdaySession.eveningTimings).join(" & ")}`,
      `Weekends ${slots(kids.weekendSession.morningTimings).join(", ")}`,
    ],
    price: `From ${kids.weekendSession.pricing[0]?.displayPrice ?? ""}/month`,
    to: "/training/kids",
    cta: "Kids batch details",
  },
];

const Toggle = styled.div`
  ${glass};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  max-width: 560px;
  margin: 0 auto 32px;
  padding: 6px;
  border-radius: 999px;
  button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 64px;
    border-radius: 999px;
    background: none;
    color: rgba(255, 255, 255, 0.7);
    transition: background 0.25s, color 0.25s;
  }
  button strong {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: 0.04em;
  }
  button small {
    font-size: 0.75rem;
    font-weight: 600;
    opacity: 0.8;
  }
  button[aria-selected="true"] {
    ${ember};
    color: #0a0a0a;
  }
`;
const OptionGrid = styled.div<{ $cols: number }>`
  display: grid;
  gap: 16px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(${({ $cols }) => $cols}, 1fr);
  }
`;
const OptionCard = styled(Link)<{ $featured?: boolean }>`
  ${glass};
  ${({ $featured }) => $featured && edgeEmber};
  display: flex;
  flex-direction: column;
  padding: 26px 24px;
  border-radius: 24px;
  transition: transform 0.25s, border-color 0.25s;
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 106, 0, 0.4);
  }
  small {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
  }
  h3 {
    ${condensed};
    margin: 10px 0 8px;
    font-size: 2rem;
    line-height: 1;
    color: white;
  }
  > p {
    font-size: 0.93rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.75);
  }
  ul {
    display: grid;
    gap: 8px;
    margin: 18px 0 20px;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.88);
  }
  li::before {
    content: "";
    flex: none;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    ${ember};
  }
  .bottom {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }
  .price {
    font-weight: 800;
    font-size: 1.05rem;
    color: white;
  }
  .go {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.accent};
    text-align: right;
  }
`;
const Where = styled.p`
  text-align: center;
  margin: -12px 0 28px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
`;

const OptionCards = ({ items }: { items: Option[] }) => (
  <OptionGrid $cols={items.length > 2 ? 2 : items.length}>
    {items.map((o) => (
      <OptionCard key={o.title} to={o.to} $featured={o.featured}>
        <small>{o.tag}</small>
        <h3>{o.title}</h3>
        <p>{o.text}</p>
        <ul>
          {o.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="bottom">
          <span className="price">{o.price}</span>
          <span className="go">
            {o.cta} <ArrowRight size={15} />
          </span>
        </div>
      </OptionCard>
    ))}
  </OptionGrid>
);

export const ChooseTraining = () => {
  const [mode, setMode] = useStateTabs<"online" | "offline">("online");
  return (
    <Section $glow id="training" style={{ scrollMarginTop: 60 }}>
      <Wrap $w={1000}>
        <SectionHeading eyebrow="Choose your training">
          Online or <Ember>Offline?</Ember>
        </SectionHeading>
        <Toggle role="tablist" aria-label="Training type">
          <button
            type="button"
            role="tab"
            id="tab-online"
            aria-selected={mode === "online"}
            aria-controls="panel-online"
            onClick={() => setMode("online")}
          >
            <strong>
              <Globe size={18} aria-hidden="true" /> Online
            </strong>
            <small>Anywhere in the world</small>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-offline"
            aria-selected={mode === "offline"}
            aria-controls="panel-offline"
            onClick={() => setMode("offline")}
          >
            <strong>
              <MapPin size={18} aria-hidden="true" /> Offline
            </strong>
            <small>Madhapur, Hyderabad</small>
          </button>
        </Toggle>
        <div role="tabpanel" id="panel-online" aria-labelledby="tab-online" hidden={mode !== "online"}>
          <Where>Live on video, from home. Join from any city or country.</Where>
          <OptionCards items={ONLINE_OPTIONS} />
        </div>
        <div role="tabpanel" id="panel-offline" aria-labelledby="tab-offline" hidden={mode !== "offline"}>
          <Where>At our academy in Madhapur, Hyderabad, near Mindspace and HITEC City.</Where>
          <OptionCards items={OFFLINE_OPTIONS} />
        </div>
      </Wrap>
    </Section>
  );
};

// ── Programs ────────────────────────────────────────────────────────────────
const DemoCard = styled(DemoLink)`
  ${glass};
  ${edgeEmber};
  display: block;
  margin-top: 40px;
  padding: 36px 24px;
  border-radius: 40px;
  text-align: center;
  overflow: hidden;
  &::after {
    content: "";
    position: absolute;
    top: -96px;
    left: 15%;
    width: 70%;
    height: 192px;
    border-radius: 50%;
    background: rgba(255, 106, 0, 0.25);
    filter: blur(48px);
    pointer-events: none;
  }
  h2 {
    ${condensed};
    margin-top: 16px;
    font-size: clamp(2.4rem, 10vw, 3.75rem);
    line-height: 1;
    color: white;
  }
  p {
    max-width: 44rem;
    margin: 18px auto 0;
    font-size: 1rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.78);
  }
  p b {
    color: ${({ theme }) => theme.colors.accent};
  }
  > span:last-child {
    ${emberButton};
    min-height: 48px;
    padding: 0 30px;
    margin-top: 28px;
    font-size: 0.85rem;
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 48px;
  }
`;
const Eyebrow = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`;

export const Programs = () => (
  <Section id="skills" style={{ paddingTop: 0 }}>
    <Wrap>
      <DemoCard>
        <Eyebrow>Free Demo</Eyebrow>
        <h2>
          Experience the School – <Ember>On Us.</Ember>
        </h2>
        <p>
          <b>Online:</b> your first 3 live sessions are free. <b>At the academy:</b> your first session is free on
          any weekday. A weekend demo is ₹800, adjusted in your package when you join.
        </p>
        <span>
          Book a demo <ArrowRight size={16} />
        </span>
      </DemoCard>
    </Wrap>
  </Section>
);

// ── What you get ────────────────────────────────────────────────────────────
export const Offer = () => (
  <Section>
    <Wrap>
      <SectionHeading eyebrow="The Offer">
        What You're <Ember>Going To Get</Ember>
      </SectionHeading>
      <Stack>
        <Accordion index="01" title="Training Includes">
          <CheckList
            items={[
              "Strength & conditioning",
              "Calisthenics fundamentals",
              "Fat loss through skill training",
              "Handstands & balance",
              "Core & mobility",
              "Skill progressions at your pace",
            ]}
          />
        </Accordion>
        <Accordion index="02" title="Why Choose ICS?">
          <CheckList
            items={[
              "Experienced coaches",
              "Warm-up, workout & cool-down every session",
              "Beginner-friendly progressions",
              "Rigs, bars, rings & turf in Madhapur",
              "A supportive community",
            ]}
          />
        </Accordion>
      </Stack>
    </Wrap>
  </Section>
);

// ── Reviews ─────────────────────────────────────────────────────────────────
interface Review {
  author: string;
  rating: number;
  text: string;
}
const reviews = (googleReviews.reviews as Review[]).filter((r) => r.text);
const reviewsUrl = business.googleBusinessProfile || googleReviews.googleMapsUri;

const ReviewRow = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 20px;
  padding: 12px 20px 20px;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;
const ReviewCard = styled.figure`
  ${glass};
  position: relative;
  flex: none;
  width: min(85vw, 420px);
  margin: 0;
  padding: 26px 24px;
  border-radius: 28px;
  scroll-snap-align: start;
  overflow: hidden;
  &::before {
    content: "“";
    ${condensed};
    position: absolute;
    top: -16px;
    right: 22px;
    font-size: 8rem;
    line-height: 1;
    ${ember};
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    opacity: 0.2;
  }
  blockquote {
    margin: 16px 0 18px;
    font-size: 0.93rem;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.82);
    display: -webkit-box;
    -webkit-line-clamp: 6;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  figcaption {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  figcaption span {
    ${ember};
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    color: #0a0a0a;
    font-size: 1rem;
    letter-spacing: 0;
  }
`;
const Stars = styled.div`
  display: flex;
  gap: 4px;
  color: ${({ theme }) => theme.colors.accent};
`;
const ArrowBtn = styled.button`
  ${glass};
  display: none;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  color: white;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: grid;
  }
`;
const ReviewNav = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const Reviews = () => {
  const row = useRef<HTMLDivElement>(null);
  const move = (dir: number) => row.current?.scrollBy({ left: dir * 400, behavior: "smooth" });
  if (!reviews.length) return null;
  return (
    <Section $glow id="reviews" style={{ paddingInline: 0 }}>
      <Wrap $w={1180}>
        <SectionHeading eyebrow="Google Reviews">
          Voices of <Ember>The School</Ember>
        </SectionHeading>
        <ReviewRow ref={row}>
          {reviews.map((r) => (
            <ReviewCard key={r.author}>
              <Stars aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
                ))}
              </Stars>
              <blockquote>"{r.text}"</blockquote>
              <figcaption>
                <span aria-hidden="true">{r.author.trim().charAt(0).toUpperCase()}</span>
                {r.author}
              </figcaption>
            </ReviewCard>
          ))}
        </ReviewRow>
        <ReviewNav>
          <ArrowBtn onClick={() => move(-1)} aria-label="Previous review">
            <ChevronLeft size={26} />
          </ArrowBtn>
          {reviewsUrl && (
            <a href={reviewsUrl} target="_blank" rel="noreferrer">
              All reviews on Google <ExternalLink size={14} />
            </a>
          )}
          <ArrowBtn onClick={() => move(1)} aria-label="Next review">
            <ChevronRight size={26} />
          </ArrowBtn>
        </ReviewNav>
      </Wrap>
    </Section>
  );
};

// ── Community ───────────────────────────────────────────────────────────────
const COMMUNITY = [
  { src: "/hero/ics-certificates-hd.webp", w: 1600, h: 901, alt: "Members with their certificates at Indian Calisthenics School" },
  { src: "/hero/halloween-hd.webp", w: 1200, h: 1600, alt: "Halloween party at Indian Calisthenics School" },
  { src: "/hero/street-run-crew-hd.webp", w: 1280, h: 1600, alt: "Run and calisthenics crew in Hyderabad" },
  { src: "/hero/courtyard-meetup-hd.webp", w: 1320, h: 922, alt: "Hyderabad calisthenics community meetup" },
  { src: "/hero/night-session-hd.webp", w: 1007, h: 1600, alt: "Night training session with the community" },
  { src: "/hero/street-community-hd.webp", w: 1440, h: 1106, alt: "Members together after a group session" },
];
const Collage = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 150px;
  gap: 10px;
  > div {
    border-radius: 18px;
    overflow: hidden;
    ${edgeEmber};
  }
  > div:nth-child(1),
  > div:nth-child(4) {
    grid-column: span 2;
    grid-row: span 2;
  }
  > div:nth-child(2),
  > div:nth-child(3) {
    grid-row: span 2;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s ease;
  }
  > div:hover img {
    transform: scale(1.05);
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(4, 1fr);
    grid-auto-rows: 170px;
    gap: 14px;
    > div:nth-child(4) {
      grid-column: span 2;
      grid-row: span 1;
    }
  }
`;
export const Community = () => (
  <Section id="community">
    <Wrap $w={1180}>
      <SectionHeading eyebrow="Community First">
        More Than <Ember>A Training Space</Ember>
      </SectionHeading>
      <Collage>
        {COMMUNITY.map((c) => (
          <div key={c.src}>
            <img src={c.src} width={c.w} height={c.h} alt={c.alt} loading="lazy" decoding="async" />
          </div>
        ))}
      </Collage>
    </Wrap>
  </Section>
);

// ── At a glance & FAQ ───────────────────────────────────────────────────────
const FACTS: [string, string][] = [
  ["Where", `${business.streetAddress}, Madhapur, Hyderabad ${business.postalCode}, near Mindspace and HITEC City`],
  ["Online", "Live group training (from ₹4,444/month, first 3 sessions free) and online personal training (₹15,000), anywhere in the world"],
  ["Adult fees", "Weekdays ₹7,777/month (₹22,222 quarterly) · Weekends ₹4,444/month"],
  ["Kids (The Mighty Tribe, ages 3+)", "Weekdays ₹5,555/month · Weekends ₹3,333/month"],
  ["Timings", `Mon–Fri 6:30–9:30 AM & 6–9 PM (kids 5–7 PM) · Sat–Sun ${business.hours[2]?.display ?? ""}`],
  ["Levels", "Complete beginners to advanced: push-ups and pull-ups to handstands, levers and muscle-ups"],
  ["Demo", `Free on weekdays · Weekend demo ₹800, adjusted when you join · WhatsApp ${phoneDisplay}`],
];
const Facts = styled.dl`
  display: grid;
  gap: 12px;
  margin: 0;
  > div {
    ${glass};
    padding: 16px 20px;
    border-radius: 18px;
  }
  dt {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
  }
  dd {
    margin: 6px 0 0;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.85);
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr 1fr;
  }
`;
export const AtAGlance = () => (
  <Section id="at-a-glance" aria-label="At a glance" style={{ paddingBottom: 0 }}>
    <Wrap>
      <SectionHeading eyebrow="At a glance">
        {business.name} <Ember>in short</Ember>
      </SectionHeading>
      <Facts>
        {FACTS.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </Facts>
    </Wrap>
  </Section>
);

// Text must stay identical to the FAQPage schema; both read faqData.
export const HomeFaq = () => (
  <Section $glow id="faq">
    <Wrap>
      <SectionHeading eyebrow="Got Questions?">
        Quick <Ember>Answers</Ember>
      </SectionHeading>
      <FaqList faqs={faqData} />
    </Wrap>
  </Section>
);
