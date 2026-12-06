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
const ICS_LOGO = "/logo-512.png";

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

const TwoCol = styled.div`
  display: grid;
  gap: 36px;
  align-items: center;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr 1fr;
    gap: 56px;
  }
`;
const Photos = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  img {
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    border-radius: 20px;
  }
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
  ${glass};
  padding: 40px 24px;
  border-radius: 32px;
  text-align: center;
  background: ${({ theme }) => theme.gradients.dark};
  border: 1px solid rgba(255, 106, 0, 0.3);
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
          <span className="x" aria-hidden="true">
            ×
          </span>
          <img className="ics" src={ICS_LOGO} alt="Indian Calisthenics School logo" width={512} height={512} />
        </Logos>
        <Collab>The Mighty Tribe × Indian Calisthenics School</Collab>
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

      <PageSection $alt>
        <Container>
          <TwoCol>
            <div>
              <H2>Who it's for</H2>
              <Bullets>
                {page.forWhom.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </Bullets>
              <ReadMore to={page.relatedPost.path}>
                Read: {page.relatedPost.title} <ArrowRight size={16} />
              </ReadMore>
            </div>
            <Photos>
              {page.gallery.map((img) => (
                <Img key={img.src} image={img} sizes="(min-width: 768px) 25vw, 50vw" />
              ))}
            </Photos>
          </TwoCol>
        </Container>
      </PageSection>

      <PageSection id="timings">
        <Container>
          <Heading>
            Timings <Ember>&amp; Fees</Ember>
          </Heading>
          <Sub>Weekday and weekend batches at Indian Calisthenics School, Madhapur.</Sub>
          {schedule}
        </Container>
      </PageSection>

      <PageSection $alt>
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
