// ICS Online Group Training: live 40-minute group classes from home, Mon–Fri.
// All content (plan, prices, FAQs) lives in src/data/onlineProgram.ts.
import { useEffect, useState } from "react";
import styled from "styled-components";
import { Check, Clock, MessageCircle, Sparkles } from "lucide-react";
import { whatsappLink } from "../data/business";
import {
  ONLINE,
  equipment,
  howItWorks,
  whoItsFor,
  onlineFaqs,
  onlinePlans,
  progression,
  quickFacts,
  sessionParts,
  weekPlan,
} from "../data/onlineProgram";
import {
  Bullets,
  ButtonLink,
  Container,
  ContactActions,
  Eyebrow,
  FaqList,
  H2,
  Lead,
  PageHeader,
  PageSection,
} from "../components/ui";
import { trackEvent } from "../analytics";

// ─── Quick facts strip ───────────────────────────────────────────────────────
const Facts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 28px;
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(4, 1fr);
  }
`;
const Fact = styled.div`
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  strong {
    display: block;
    font-size: 1.25rem;
    color: ${({ theme }) => theme.colors.accent};
  }
  span {
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const FreeBadge = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: rgba(255, 106, 0, 0.1);
  border: 1px solid rgba(255, 106, 0, 0.35);
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.85rem;
  font-weight: 700;
`;

// ─── Steps ───────────────────────────────────────────────────────────────────
const Steps = styled.ol`
  display: grid;
  gap: 14px;
  list-style: none;
  padding: 0;
  counter-reset: step;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(4, 1fr);
  }
  li {
    counter-increment: step;
    padding: 22px;
    border-radius: ${({ theme }) => theme.radius.lg};
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
  }
  li::before {
    content: counter(step);
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    margin-bottom: 14px;
    border-radius: 50%;
    background: ${({ theme }) => theme.gradients.fire};
    color: ${({ theme }) => theme.colors.onAccent};
    font-weight: 800;
  }
  h3 {
    font-size: 1.05rem;
    margin-bottom: 6px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 0.92rem;
    line-height: 1.6;
  }
`;

// ─── 40-minute session bar ───────────────────────────────────────────────────
const Bar = styled.div`
  display: flex;
  gap: 4px;
  height: 56px;
  margin: 8px 0 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
`;
const Segment = styled.div<{ $grow: number; $main?: boolean }>`
  flex: ${({ $grow }) => $grow};
  display: grid;
  place-items: center;
  min-width: 64px;
  font-size: 0.8rem;
  font-weight: 700;
  background: ${({ $main, theme }) => ($main ? theme.gradients.fire : "#1F1F1F")};
  color: ${({ $main, theme }) => ($main ? theme.colors.onAccent : theme.colors.ink)};
`;
const PartList = styled.div`
  display: grid;
  gap: 10px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(3, 1fr);
  }
  div {
    padding: 16px 18px;
    border-radius: ${({ theme }) => theme.radius.md};
    border: 1px solid ${({ theme }) => theme.colors.border};
  }
  strong {
    display: block;
    margin-bottom: 4px;
  }
  span {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 0.9rem;
  }
`;

// ─── Weekly plan (day tabs) ──────────────────────────────────────────────────
const Tabs = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  padding: 6px;
  margin-bottom: 18px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  button {
    min-height: 44px;
    border-radius: ${({ theme }) => theme.radius.pill};
    font-weight: 700;
    font-size: 0.88rem;
    color: ${({ theme }) => theme.colors.muted};
    background: none;
  }
  button[aria-selected="true"] {
    background: ${({ theme }) => theme.gradients.fire};
    color: ${({ theme }) => theme.colors.onAccent};
  }
`;
const DayCard = styled.div`
  padding: 22px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  h3 {
    font-size: 1.4rem;
    margin-bottom: 6px;
  }
  > p {
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.6;
  }
`;
const Block = styled.div`
  margin-top: 22px;
  h4 {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 0.75rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
    margin-bottom: 10px;
  }
  h4 span {
    color: ${({ theme }) => theme.colors.muted};
    letter-spacing: 0.04em;
    text-transform: none;
  }
`;
const Chips = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;
  li {
    padding: 7px 12px;
    border-radius: ${({ theme }) => theme.radius.pill};
    background: #1c1c1c;
    font-size: 0.85rem;
  }
`;
const Format = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 10px;
`;
const Moves = styled.ul`
  display: grid;
  gap: 8px;
  list-style: none;
  padding: 0;
  li {
    padding: 14px 16px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: #0f0f0f;
    border: 1px solid ${({ theme }) => theme.colors.border};
  }
  .top {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-weight: 700;
  }
  .top span {
    color: ${({ theme }) => theme.colors.accent};
    font-size: 0.85rem;
    white-space: nowrap;
  }
  .levels {
    display: grid;
    gap: 2px;
    margin-top: 6px;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.muted};
  }
  .levels b {
    color: ${({ theme }) => theme.colors.ink};
    font-weight: 600;
  }
`;

// ─── Equipment + progression ─────────────────────────────────────────────────
const TwoCol = styled.div`
  display: grid;
  gap: 32px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr 1fr;
    gap: 56px;
  }
`;
const Weeks = styled.div`
  display: grid;
  gap: 10px;
  > div {
    display: grid;
    grid-template-columns: 76px 1fr;
    gap: 14px;
    padding: 14px 16px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
  }
  b {
    color: ${({ theme }) => theme.colors.accent};
    font-size: 0.85rem;
  }
  strong {
    display: block;
  }
  span {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 0.88rem;
  }
`;

// ─── Pricing ─────────────────────────────────────────────────────────────────
const Plans = styled.div`
  display: grid;
  gap: 14px;
  margin-top: 8px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
const Plan = styled.div<{ $popular?: boolean }>`
  position: relative;
  padding: 24px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ $popular }) => ($popular ? "rgba(255, 106, 0, 0.08)" : "#141414")};
  border: 2px solid
    ${({ $popular, theme }) => ($popular ? theme.colors.accent : "rgba(255, 255, 255, 0.08)")};
  h3 {
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.muted};
    margin-bottom: 8px;
  }
  .price {
    font-size: 2rem;
    font-weight: 800;
  }
  .price small {
    font-size: 0.85rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.muted};
  }
  .note {
    margin-top: 6px;
    color: ${({ theme }) => theme.colors.accent};
    font-size: 0.88rem;
    font-weight: 600;
  }
`;
const Popular = styled.span`
  position: absolute;
  top: -12px;
  right: 18px;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.gradients.fire};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 0.72rem;
  font-weight: 800;
`;
const Included = styled.ul`
  display: grid;
  gap: 10px;
  margin-top: 24px;
  list-style: none;
  padding: 0;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(2, 1fr);
  }
  li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    color: ${({ theme }) => theme.colors.muted};
  }
  svg {
    flex: none;
    margin-top: 3px;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const CtaBox = styled.div`
  padding: 32px 24px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.gradients.dark};
  border: 1px solid rgba(255, 106, 0, 0.3);
  text-align: center;
  > div {
    justify-content: center;
  }
`;

const FreeDemoButton = ({ from }: { from: string }) => {
  const wa = whatsappLink(ONLINE.whatsappText);
  if (!wa) return null;
  return (
    <ButtonLink
      $primary
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { from })}
      style={{ marginTop: 20 }}
    >
      <MessageCircle size={18} /> Book {ONLINE.freeDemos} free demos
    </ButtonLink>
  );
};

const totalMinutes = sessionParts.reduce((s, p) => s + p.minutes, 0);

export const OnlinePage = () => {
  const [dayIndex, setDayIndex] = useState(0);
  // Open on today's plan (Mon–Fri) once the page is running in the browser
  useEffect(() => {
    const d = new Date().getDay(); // 0 = Sunday
    if (d >= 1 && d <= 5) setDayIndex(d - 1);
  }, []);
  const day = weekPlan[dayIndex];

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: ONLINE.shortName, path: ONLINE.path },
        ]}
        eyebrow="ICS Online Group Training · Live"
        title="The 40-Minute Military Bodyweight Workout"
        intro={[
          "A disciplined, military-style bodyweight workout (calisthenics) you do live from home. 40 minutes, Monday to Friday, morning and evening batches.",
          "Made for busy office workers and founders who can't get to a gym. Total beginners welcome: a real coach leads every class and checks your form on camera.",
        ]}
      >
        <FreeBadge>
          <Sparkles size={16} aria-hidden="true" /> First {ONLINE.freeDemos} sessions free
        </FreeBadge>
        <ContactActions whatsappText={ONLINE.whatsappText} />
        <Facts>
          {quickFacts.map(([big, small]) => (
            <Fact key={big}>
              <strong>{big}</strong>
              <span>{small}</span>
            </Fact>
          ))}
        </Facts>
      </PageHeader>

      <PageSection>
        <Container style={{ maxWidth: 820 }}>
          <Eyebrow>Who it's for</Eyebrow>
          <H2>No time? No gym? No experience? Perfect.</H2>
          <Bullets>
            {whoItsFor.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </Bullets>
        </Container>
      </PageSection>

      <PageSection $alt>
        <Container>
          <Eyebrow>How it works</Eyebrow>
          <H2>Start in 4 simple steps</H2>
          <Steps>
            {howItWorks.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Steps>
        </Container>
      </PageSection>

      <PageSection>
        <Container>
          <Eyebrow>
            <Clock size={13} aria-hidden="true" style={{ verticalAlign: "-2px" }} /> Every class
          </Eyebrow>
          <H2>{totalMinutes} minutes, start to finish</H2>
          <Bar aria-hidden="true">
            {sessionParts.map((p) => (
              <Segment key={p.label} $grow={p.minutes} $main={p.label === "Workout"}>
                {p.minutes} min
              </Segment>
            ))}
          </Bar>
          <PartList>
            {sessionParts.map((p) => (
              <div key={p.label}>
                <strong>
                  {p.label} · {p.minutes} min
                </strong>
                <span>{p.note}</span>
              </div>
            ))}
          </PartList>
        </Container>
      </PageSection>

      <PageSection $alt id="weekly-plan">
        <Container style={{ maxWidth: 820 }}>
          <Eyebrow>Your week</Eyebrow>
          <H2>What we train each day</H2>
          <Lead style={{ marginBottom: 22 }}>
            Tap a day to see the plan. Every exercise has a beginner and an intermediate version.
          </Lead>
          <Tabs role="tablist" aria-label="Day of the week">
            {weekPlan.map((d, i) => (
              <button
                key={d.day}
                type="button"
                role="tab"
                id={`tab-${d.short}`}
                aria-selected={i === dayIndex}
                aria-controls="day-panel"
                onClick={() => setDayIndex(i)}
              >
                {d.short}
              </button>
            ))}
          </Tabs>
          <DayCard role="tabpanel" id="day-panel" aria-labelledby={`tab-${day.short}`}>
            <Eyebrow style={{ marginBottom: 6 }}>{day.day}</Eyebrow>
            <h3>{day.focus}</h3>
            <p>{day.goal}</p>

            <Block>
              <h4>
                Warm-up <span>7 min</span>
              </h4>
              <Chips>
                {day.warmup.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </Chips>
            </Block>

            <Block>
              <h4>
                Workout <span>28 min</span>
              </h4>
              <Format>{day.workoutFormat}</Format>
              <Moves>
                {day.workout.map((m) => (
                  <li key={m.name}>
                    <div className="top">
                      {m.name}
                      <span>{m.dose}</span>
                    </div>
                    <div className="levels">
                      <div>
                        <b>Beginner:</b> {m.beginner}
                      </div>
                      <div>
                        <b>Intermediate:</b> {m.intermediate}
                      </div>
                    </div>
                  </li>
                ))}
              </Moves>
            </Block>

            <Block>
              <h4>
                Cool-down <span>5 min</span>
              </h4>
              <Chips>
                {day.cooldown.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </Chips>
            </Block>
          </DayCard>
        </Container>
      </PageSection>

      <PageSection>
        <Container>
          <TwoCol>
            <div>
              <Eyebrow>What you need</Eyebrow>
              <H2 style={{ fontSize: "1.8rem" }}>Train from your living room</H2>
              <Bullets>
                {equipment.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </Bullets>
            </div>
            <div>
              <Eyebrow>4-week plan</Eyebrow>
              <H2 style={{ fontSize: "1.8rem" }}>Get a little stronger every week</H2>
              <Weeks>
                {progression.map((w) => (
                  <div key={w.week}>
                    <b>{w.week}</b>
                    <div>
                      <strong>{w.title}</strong>
                      <span>{w.text}</span>
                    </div>
                  </div>
                ))}
              </Weeks>
            </div>
          </TwoCol>
        </Container>
      </PageSection>

      <PageSection $alt id="pricing">
        <Container>
          <Eyebrow>Fees</Eyebrow>
          <H2>Simple plans</H2>
          <Lead style={{ marginBottom: 26 }}>
            Your first {ONLINE.freeDemos} sessions are free. If you join, they count as part of your plan.
          </Lead>
          <Plans>
            {onlinePlans.map((p) => (
              <Plan key={p.id} $popular={p.popular}>
                {p.popular && <Popular>MOST POPULAR</Popular>}
                <h3>{p.name}</h3>
                <div className="price">
                  {p.price} <small>{p.per}</small>
                </div>
                <div className="note">{p.note}</div>
              </Plan>
            ))}
          </Plans>
          <Included>
            {[
              "Live coach-led classes, Monday to Friday",
              "Morning and evening batches",
              "Form checks on camera",
              "Beginner and intermediate options",
              "4-week progression and test week",
              "WhatsApp support from the ICS team",
            ].map((t) => (
              <li key={t}>
                <Check size={18} aria-hidden="true" /> {t}
              </li>
            ))}
          </Included>
        </Container>
      </PageSection>

      <PageSection>
        <Container style={{ maxWidth: 820 }}>
          <Eyebrow>FAQ</Eyebrow>
          <H2>Questions about online classes</H2>
          <FaqList faqs={onlineFaqs} />
        </Container>
      </PageSection>

      <PageSection $alt>
        <Container style={{ maxWidth: 820 }}>
          <CtaBox>
            <H2>Take the 40-minute challenge: {ONLINE.freeDemos} classes free</H2>
            <Lead>Message us on WhatsApp and we'll send you the class link.</Lead>
            <FreeDemoButton from="online_page" />
          </CtaBox>
        </Container>
      </PageSection>
    </>
  );
};
