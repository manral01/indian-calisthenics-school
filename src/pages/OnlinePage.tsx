// ICS Online Group Training: live 40-minute bodyweight classes from home, Mon–Fri.
// All content (overview, prices, quiz, FAQs) lives in src/data/onlineProgram.ts.
import styled from "styled-components";
import { ArrowRight, Check, Clock, Sparkles } from "lucide-react";
import {
  ONLINE,
  audience,
  equipment,
  howItWorks,
  onlineFaqs,
  onlinePlans,
  progression,
  quickFacts,
  sessionParts,
  weekOverview,
} from "../data/onlineProgram";
import { Bullets, Container, Eyebrow, FaqList, H2, Lead, PageHeader, PageSection } from "../components/ui";
import { OnlineQuiz } from "../components/OnlineQuiz";

// ─── Shared bits ─────────────────────────────────────────────────────────────
const BookButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 54px;
  padding: 0 26px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.gradients.fire};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 1rem;
  font-weight: 800;
  transition: transform 0.2s;
  &:hover {
    transform: translateY(-2px);
  }
  @media (max-width: 639px) {
    width: 100%;
  }
`;
const Book = ({ children = "Book your free session now" }: { children?: string }) => (
  <BookButton href="#book">
    {children} <ArrowRight size={18} aria-hidden="true" />
  </BookButton>
);

const Card = styled.div`
  padding: 22px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  h3 {
    font-size: 1.1rem;
    margin-bottom: 6px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 0.92rem;
    line-height: 1.6;
  }
`;

// ─── Header ──────────────────────────────────────────────────────────────────
const FreeBadge = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0 22px;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: rgba(255, 106, 0, 0.1);
  border: 1px solid rgba(255, 106, 0, 0.35);
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.85rem;
  font-weight: 700;
`;
const Facts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 26px;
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
    font-size: 1.2rem;
    color: ${({ theme }) => theme.colors.accent};
  }
  span {
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

// ─── Who it's for ────────────────────────────────────────────────────────────
const AudienceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
  }
  .icon {
    font-size: 1.8rem;
    margin-bottom: 10px;
  }
  ${Card} {
    padding: 18px;
  }
`;

// ─── 40-minute bar ───────────────────────────────────────────────────────────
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
const Parts = styled.div`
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

// ─── Week overview ───────────────────────────────────────────────────────────
const Week = styled.ol`
  display: grid;
  gap: 10px;
  list-style: none;
  padding: 0;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(5, 1fr);
  }
  li {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
      padding: 20px 18px;
    }
  }
  .day {
    display: grid;
    place-items: center;
    flex: none;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: rgba(255, 106, 0, 0.12);
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 800;
    font-size: 0.9rem;
  }
  strong {
    display: block;
    font-size: 1.02rem;
  }
  span {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 0.88rem;
  }
`;

// ─── Steps ───────────────────────────────────────────────────────────────────
const Steps = styled.ol`
  display: grid;
  gap: 12px;
  list-style: none;
  padding: 0;
  counter-reset: step;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(4, 1fr);
  }
  li {
    counter-increment: step;
  }
  li ${Card}::before {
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
`;

// ─── Booking ─────────────────────────────────────────────────────────────────
const BookGrid = styled.div`
  display: grid;
  gap: 28px;
  align-items: start;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 0.8fr 1.2fr;
    gap: 56px;
  }
`;

// ─── Equipment + progression ─────────────────────────────────────────────────
const TwoCol = styled.div`
  display: grid;
  gap: 36px;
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
  gap: 16px;
  margin: 8px 0 24px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
const Plan = styled.div<{ $popular?: boolean }>`
  position: relative;
  padding: 24px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ $popular }) => ($popular ? "rgba(255, 106, 0, 0.08)" : "#141414")};
  border: 2px solid ${({ $popular, theme }) => ($popular ? theme.colors.accent : "rgba(255, 255, 255, 0.08)")};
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
  margin-bottom: 28px;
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
  padding: 36px 24px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.gradients.dark};
  border: 1px solid rgba(255, 106, 0, 0.3);
  text-align: center;
  ${Lead} {
    margin-bottom: 22px;
  }
`;

const totalMinutes = sessionParts.reduce((s, p) => s + p.minutes, 0);

export const OnlinePage = () => (
  <>
    <PageHeader
      crumbs={[
        { name: "Home", path: "/" },
        { name: ONLINE.shortName, path: ONLINE.path },
      ]}
      eyebrow="ICS Online Group Training · Live"
      title="The 40-Minute Military-Style Bodyweight Workout"
      intro={[
        "For busy people, moms at home and anyone who just doesn't have time. Live 40-minute bodyweight (calisthenics) classes from home, Monday to Friday, morning and evening.",
        "No gym, no travel, no experience needed. A real coach leads every class and checks your form on camera.",
      ]}
    >
      <FreeBadge>
        <Sparkles size={16} aria-hidden="true" /> First {ONLINE.freeDemos} sessions free
      </FreeBadge>
      <div>
        <Book />
      </div>
      <Facts>
        {quickFacts.map(([big, small]) => (
          <Fact key={big}>
            <strong>{big}</strong>
            <span>{small}</span>
          </Fact>
        ))}
      </Facts>
    </PageHeader>

    <PageSection $alt>
      <Container>
        <Eyebrow>Who it's for</Eyebrow>
        <H2>Made for people with no time</H2>
        <AudienceGrid>
          {audience.map((a) => (
            <Card key={a.title}>
              <div className="icon" aria-hidden="true">
                {a.icon}
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </Card>
          ))}
        </AudienceGrid>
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
        <Parts>
          {sessionParts.map((p) => (
            <div key={p.label}>
              <strong>
                {p.label} · {p.minutes} min
              </strong>
              <span>{p.note}</span>
            </div>
          ))}
        </Parts>
      </Container>
    </PageSection>

    <PageSection $alt>
      <Container>
        <Eyebrow>Your week</Eyebrow>
        <H2>A different focus every day</H2>
        <Week>
          {weekOverview.map((d) => (
            <li key={d.day}>
              <div className="day">{d.day}</div>
              <div>
                <strong>{d.focus}</strong>
                <span>{d.text}</span>
              </div>
            </li>
          ))}
        </Week>
      </Container>
    </PageSection>

    <PageSection>
      <Container>
        <Eyebrow>How it works</Eyebrow>
        <H2>Start in 4 simple steps</H2>
        <Steps>
          {howItWorks.map((s) => (
            <li key={s.title}>
              <Card>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Card>
            </li>
          ))}
        </Steps>
      </Container>
    </PageSection>

    <PageSection $alt id="book" style={{ scrollMarginTop: 72 }}>
      <Container>
        <BookGrid>
          <div>
            <Eyebrow>Book now</Eyebrow>
            <H2>Book your free session now</H2>
            <Lead>
              Answer 7 quick questions so your coach knows where to start. Then we'll send your batch and class
              link on WhatsApp.
            </Lead>
            <Bullets style={{ marginTop: 22 }}>
              <li>First {ONLINE.freeDemos} sessions free</li>
              <li>Counted in your plan if you join</li>
              <li>No payment needed to book</li>
            </Bullets>
          </div>
          <OnlineQuiz />
        </BookGrid>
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
            "Easy and harder versions of every move",
            "4-week progression and test week",
            "WhatsApp support from the ICS team",
          ].map((t) => (
            <li key={t}>
              <Check size={18} aria-hidden="true" /> {t}
            </li>
          ))}
        </Included>
        <Book>Start with 3 free sessions</Book>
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
          <H2>Take the 40-minute challenge</H2>
          <Lead>{ONLINE.freeDemos} free classes. No gym, no travel, no experience needed.</Lead>
          <Book />
        </CtaBox>
      </Container>
    </PageSection>
  </>
);
