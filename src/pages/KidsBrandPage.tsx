// The Mighty Tribe: kids brand page (in collaboration with Indian Calisthenics School).
// Laid out like a brand home page. Content comes from programPages.kids so the
// FAQs, schema and facts stay in one place.
import type { ReactNode } from "react";
import styled from "styled-components";
import { ArrowRight, MessageCircle } from "lucide-react";
import { programPages } from "../data/programPages";
import { whatsappLink } from "../data/business";
import { GlanceFacts } from "../components/QuickFacts";
import { Breadcrumbs, Bullets, Container, FaqList, H2, Img, Lead, PageSection } from "../components/ui";
import { Ember, condensed, emberButton, glass } from "../components/home/kit";
import { Link } from "../router";
import { trackEvent } from "../analytics";

const page = programPages.kids;

// Real class photos (enhanced, in /public/tmt)
const PHOTOS = [
  { src: "/tmt/tmt-pushup-line.webp", w: 1320, h: 1368, alt: "Kids smiling in a push-up line at The Mighty Tribe" },
  { src: "/tmt/tmt-coach-spot.webp", w: 1126, h: 1600, alt: "Coach helping a child into a pike position" },
  { src: "/tmt/tmt-balance-game.webp", w: 1208, h: 1600, alt: "Kids playing a single-leg balance game" },
  { src: "/tmt/tmt-floor-seated.webp", w: 1200, h: 1600, alt: "Kids doing seated core work on the mats" },
  { src: "/tmt/tmt-childs-pose.webp", w: 1200, h: 1600, alt: "Kids stretching in child's pose with their coach" },
  { src: "/tmt/tmt-group-cli.webp", w: 900, h: 1600, alt: "The Mighty Tribe kids and coaches showing peace signs" },
];

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// ─── Hero ────────────────────────────────────────────────────────────────────
const Hero = styled.section`
  position: relative;
  padding: 104px 20px 48px;
  text-align: center;
  background:
    radial-gradient(60% 50% at 50% 20%, rgba(255, 106, 0, 0.12), transparent 70%),
    ${({ theme }) => theme.colors.background};
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 140px 24px 64px;
  }
  nav ol {
    justify-content: center;
  }
`;
const Logos = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin: 8px 0 22px;
  img {
    border-radius: 24px;
    box-shadow: 0 14px 40px -12px rgba(17, 17, 17, 0.25);
    background: white;
  }
  .tmt {
    width: 132px;
    height: 132px;
  }
  .ics {
    width: 84px;
    height: 84px;
    border-radius: 20px;
  }
  .x {
    ${condensed};
    font-size: 2.2rem;
    color: ${({ theme }) => theme.colors.accent};
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 26px;
    .tmt {
      width: 168px;
      height: 168px;
    }
    .ics {
      width: 104px;
      height: 104px;
    }
  }
`;
const Collab = styled.p`
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 10px;
`;
const BrandName = styled.h1`
  ${condensed};
  font-size: clamp(3.6rem, 16vw, 7rem);
  line-height: 0.88;
  letter-spacing: 0.02em;
  margin-bottom: 14px;
`;
const Tagline = styled.p`
  ${condensed};
  font-size: clamp(1.4rem, 5vw, 2rem);
  letter-spacing: 0.08em;
  margin-bottom: 16px;
`;
const HeroText = styled.p`
  max-width: 40rem;
  margin: 0 auto 26px;
  font-size: 1.02rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.colors.muted};
`;
const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 28px;
  span {
    ${glass};
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
  }
`;
const Ctas = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  max-width: 360px;
  margin: 0 auto;
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: row;
    justify-content: center;
    max-width: none;
  }
`;
const Primary = styled.a`
  ${emberButton};
  padding: 0 30px;
  font-size: 0.9rem;
  letter-spacing: 0.1em;
`;
const Secondary = styled.a`
  ${glass};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 56px;
  padding: 0 28px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;
const HeroPhoto = styled.div`
  max-width: 980px;
  margin: 40px auto 0;
  border-radius: 28px;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  box-shadow: 0 30px 70px -30px rgba(17, 17, 17, 0.35);
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 35%;
  }
  @media (max-width: 639px) {
    aspect-ratio: 4 / 5;
  }
`;

// ─── Mix: 40 / 40 / 20 ───────────────────────────────────────────────────────
const Mix = styled.div`
  display: grid;
  gap: 14px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
const MixCard = styled.div`
  ${glass};
  padding: 26px 22px;
  border-radius: 24px;
  .pct {
    ${condensed};
    font-size: 4rem;
    line-height: 0.9;
  }
  h3 {
    ${condensed};
    font-size: 1.8rem;
    margin: 6px 0 8px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.6;
  }
`;
const Values = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 26px;
  margin-top: 36px;
  span {
    ${condensed};
    font-size: clamp(1.4rem, 5vw, 1.9rem);
    letter-spacing: 0.14em;
  }
  b {
    font-weight: 400;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

// ─── Levels ──────────────────────────────────────────────────────────────────
const LevelGrid = styled.ol`
  display: grid;
  gap: 14px;
  margin-top: 26px;
  list-style: none;
  padding: 0;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(3, 1fr);
  }
  > li {
    ${glass};
    position: relative;
    padding: 24px 22px;
    border-radius: 24px;
    overflow: hidden;
  }
  .num {
    ${condensed};
    position: absolute;
    top: -10px;
    right: 14px;
    font-size: 6rem;
    line-height: 1;
    color: rgba(255, 106, 0, 0.12);
  }
  .tag {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
  }
  h3 {
    ${condensed};
    font-size: 2rem;
    margin: 6px 0 8px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.6;
  }
  ul {
    margin-top: 14px;
    display: grid;
    gap: 6px;
  }
  ul li {
    display: flex;
    gap: 10px;
    font-size: 0.92rem;
    line-height: 1.5;
  }
  ul li::before {
    content: "✦";
    color: ${({ theme }) => theme.colors.accent};
  }
`;
const Note = styled.p`
  margin-top: 18px;
  padding: 18px 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 106, 0, 0.35);
  background: rgba(255, 106, 0, 0.06);
  line-height: 1.65;
`;

const ReadMore = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
`;
const Heading = styled(H2)`
  ${condensed};
  font-size: clamp(2.6rem, 10vw, 4rem);
  line-height: 0.92;
  letter-spacing: 0.01em;
  text-align: center;
  margin-bottom: 14px;
`;
const Sub = styled(Lead)`
  text-align: center;
  max-width: 44rem;
  margin: 0 auto 30px;
`;
const CtaBand = styled.div`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 56px 24px;
  border-radius: 32px;
  text-align: center;
  border: 1px solid rgba(255, 106, 0, 0.3);
  background: #fff;
  /* Faded class photo behind the call to action */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -2;
    background: url("/tmt/tmt-pushup-line.webp") center 40% / cover no-repeat;
    opacity: 0.22;
  }
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: radial-gradient(70% 70% at 50% 50%, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.55));
  }
`;
const Gallery = styled.div`
  columns: 2;
  column-gap: 12px;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    columns: 3;
    column-gap: 16px;
  }
  figure {
    margin: 0 0 12px;
    break-inside: avoid;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 16px 40px -24px rgba(17, 17, 17, 0.35);
    @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
      margin-bottom: 16px;
    }
  }
  img {
    width: 100%;
    height: auto;
    transition: transform 0.6s ease;
  }
  figure:hover img {
    transform: scale(1.04);
  }
`;

const mix = page.highlights.slice(0, 3).map((h) => {
  const m = h.title.match(/^(.*)\((\d+%)\)$/);
  return { name: m ? m[1].trim() : h.title, pct: m ? m[2] : "", text: h.text };
});

export const KidsBrandPage = ({ schedule }: { schedule: ReactNode }) => {
  const dm = page.instagramDm!;
  const wa = whatsappLink(page.whatsappText);
  const levels = page.levels!;
  return (
    <>
      <Hero>
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: page.name, path: page.path },
          ]}
        />
        <Logos>
          <img className="tmt" src={page.logo!.src} alt="The Mighty Tribe logo" width={480} height={480} />
        </Logos>
        <Collab>In collaboration with Indian Calisthenics School</Collab>
        <BrandName>
          The Mighty <Ember>Tribe</Ember>
        </BrandName>
        <Tagline>
          Kids Calisthenics · Gymnastics · <Ember>Parkour</Ember>
        </Tagline>
        <HeroText>
          A kids training brand, in collaboration with Indian Calisthenics School. Kids from age 3 build strength,
          balance and confidence in three clear levels, with a coach in every class.
        </HeroText>
        <Chips>
          <span>Ages 3+</span>
          <span>3 levels</span>
          <span>Certificates every level</span>
          <span>Madhapur, Hyderabad</span>
        </Chips>
        <Ctas>
          <Primary
            href={dm.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { from: "tmt_instagram" })}
          >
            <InstagramIcon /> DM {dm.handle}
          </Primary>
          {wa && (
            <Secondary
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { from: "tmt_page" })}
            >
              <MessageCircle size={18} /> WhatsApp us
            </Secondary>
          )}
        </Ctas>
        <HeroPhoto>
          <Img image={page.image} priority sizes="(min-width: 1000px) 980px, 100vw" />
        </HeroPhoto>
      </Hero>

      <PageSection $alt>
        <Container>
          <Heading>
            One Class, <Ember>Three Disciplines</Ember>
          </Heading>
          <Sub>Every class mixes calisthenics, gymnastics and parkour, so kids grow strong, flexible and fearless.</Sub>
          <Mix>
            {mix.map((m) => (
              <MixCard key={m.name}>
                {m.pct && (
                  <div className="pct">
                    <Ember>{m.pct}</Ember>
                  </div>
                )}
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </MixCard>
            ))}
          </Mix>
          <Values aria-label="Strength, balance, confidence, discipline">
            {["Strength", "Balance", "Confidence", "Discipline"].map((v, i) => (
              <span key={v}>
                {i > 0 && <b aria-hidden="true">✦ </b>}
                {v}
              </span>
            ))}
          </Values>
        </Container>
      </PageSection>

      <PageSection>
        <Container>
          <Heading>
            Life at <Ember>The Tribe</Ember>
          </Heading>
          <Sub>Real classes, real kids. Strength, play and a lot of smiles.</Sub>
          <Gallery>
            {PHOTOS.map((p) => (
              <figure key={p.src}>
                <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </Gallery>
        </Container>
      </PageSection>

      <PageSection $alt>
        <Container>
          <Heading>
            Three Levels, <Ember>One Clear Path</Ember>
          </Heading>
          <Sub>{levels.intro}</Sub>
          <LevelGrid>
            {levels.items.map((l, i) => (
              <li key={l.level}>
                <span className="num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="tag">{l.level}</span>
                <h3>{l.name}</h3>
                <p>{l.goal}</p>
                <ul>
                  {l.skills.map((sk) => (
                    <li key={sk}>{sk}</li>
                  ))}
                </ul>
              </li>
            ))}
          </LevelGrid>
          {levels.note && <Note>{levels.note}</Note>}
        </Container>
      </PageSection>

      {page.glance && <GlanceFacts title="The Mighty Tribe" facts={page.glance} />}

      <PageSection>
        <Container style={{ maxWidth: 820 }}>
          <Heading>
            Who It's <Ember>For</Ember>
          </Heading>
          <Bullets style={{ marginTop: 10 }}>
            {page.forWhom.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </Bullets>
          <div style={{ textAlign: "center" }}>
            <ReadMore to={page.relatedPost.path}>
              Read: {page.relatedPost.title} <ArrowRight size={16} />
            </ReadMore>
          </div>
        </Container>
      </PageSection>

      <PageSection $alt id="timings">
        <Container>
          <Heading>
            Timings <Ember>&amp; Fees</Ember>
          </Heading>
          <Sub>Weekday and weekend batches at Indian Calisthenics School, Madhapur.</Sub>
          {schedule}
        </Container>
      </PageSection>

      <PageSection>
        <Container style={{ maxWidth: 820 }}>
          <Heading>
            Parents <Ember>Ask</Ember>
          </Heading>
          <FaqList faqs={page.faqs} />
        </Container>
      </PageSection>

      <PageSection>
        <Container style={{ maxWidth: 860 }}>
          <CtaBand>
            <Heading>
              Join <Ember>The Tribe</Ember>
            </Heading>
            <Sub>Send us a DM on Instagram and we'll help you pick the right batch for your child.</Sub>
            <Ctas>
              <Primary href={dm.url} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> DM {dm.handle}
              </Primary>
              {wa && (
                <Secondary href={wa} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} /> WhatsApp us
                </Secondary>
              )}
            </Ctas>
          </CtaBand>
        </Container>
      </PageSection>
    </>
  );
};
