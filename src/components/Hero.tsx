import styled, { keyframes } from "styled-components";
import type { MouseEvent } from "react";
import { ArrowRight, ChevronDown, Mail, MapPin } from "lucide-react";
import { Link } from "../router";
import { DemoLink } from "./DemoBooking";
import { business } from "../data/business";
import { Ember, condensed, emberButton, glass } from "./home/kit";

const HeroSection = styled.section`
  position: relative;
  min-height: calc(100svh - 72px - env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 88px 20px 64px;
  color: #111111;
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    min-height: 100svh;
    padding: 110px 24px 80px;
  }
`;

// Plain, calm background: deep black with a soft ember glow and a faint grid.
const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(60% 45% at 50% 38%, rgba(255, 106, 0, 0.16), transparent 70%),
    radial-gradient(40% 30% at 85% 90%, rgba(255, 106, 0, 0.07), transparent 70%),
    ${({ theme }) => theme.colors.background};
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(17, 17, 17, 0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(17, 17, 17, 0.035) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(70% 60% at 50% 45%, #000 30%, transparent 80%);
    -webkit-mask-image: radial-gradient(70% 60% at 50% 45%, #000 30%, transparent 80%);
  }
  &::after {
    content: "";
    position: absolute;
    inset: auto 0 0 0;
    height: 30%;
    background: linear-gradient(180deg, transparent, ${({ theme }) => theme.colors.background});
  }
`;

const rise = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
`;

const Content = styled.div`
  position: relative;
  z-index: 2;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: ${rise} 0.8s ease-out both;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Logo = styled.img`
  width: 96px;
  height: 96px;
  border-radius: 24px;
  margin-bottom: 20px;
  box-shadow:
    0 10px 40px rgba(255, 106, 0, 0.45),
    0 0 0 1px rgba(17, 17, 17, 0.12);
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 120px;
    height: 120px;
    border-radius: 28px;
  }
`;

const outline = ``;

const Display = styled.h1`
  ${condensed};
  ${outline};
  font-size: clamp(3.6rem, 17vw, 7rem);
  line-height: 0.85;
  margin-bottom: 24px;
  span {
    display: block;
  }
`;

const Sub = styled.p`
  ${outline};
  max-width: 40rem;
  font-size: 0.9rem;
  line-height: 1.7;
  color: rgba(17, 17, 17, 0.9);
  margin-bottom: 32px;
  a {
    color: #111111;
    text-decoration: underline;
    text-decoration-color: rgba(255, 106, 0, 0.6);
    text-underline-offset: 4px;
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 1rem;
  }
`;

const Ctas = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  width: 100%;
  max-width: 340px;
  margin-bottom: 30px;
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: row;
    max-width: none;
    width: auto;
  }
`;
const Cta = styled.a`
  ${emberButton};
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 40px;
  }
`;
const Cta2 = styled(DemoLink)`
  ${glass};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 56px;
  padding: 0 32px;
  border-radius: 999px;
  color: #111111;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: border-color 0.2s, transform 0.2s;
  &:hover {
    border-color: rgba(255, 106, 0, 0.5);
    transform: translateY(-2px);
  }
`;
const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 26px;
  span {
    ${glass};
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
    color: rgba(17, 17, 17, 0.85);
  }
  b {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 16px;
  a {
    ${glass};
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    color: rgba(17, 17, 17, 0.8);
    transition:
      color 0.2s,
      transform 0.2s;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
  }
`;

const ScrollCue = styled.a`
  position: absolute;
  bottom: 18px;
  left: 50%;
  z-index: 2;
  transform: translateX(-50%);
  color: rgba(17, 17, 17, 0.5);
  svg {
    animation: ${keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}`} 1.4s ease-in-out infinite;
  }
`;

// Scroll to the training options without adding "#training" to the address,
// so refreshing the page still starts at the top.
const goToTraining = (e: MouseEvent<HTMLAnchorElement>) => {
  const el = document.getElementById("training");
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth" });
};

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const Hero = () => (
  <HeroSection id="home">
    <Backdrop aria-hidden="true" />

    <Content>
      <Logo src="/logo-512.png" alt="Indian Calisthenics School logo" width={512} height={512} fetchPriority="high" />
      <Display>
        <span>Master Your Body</span>
        <Ember>Not Machines</Ember>
      </Display>
      <Sub>
        {business.name} coaches complete beginners to advanced athletes. Train live online from anywhere in the
        world, or in person at our academy in Madhapur, Hyderabad. Group batches,{" "}
        <Link to="/training/personal-training">personal training</Link> and{" "}
        <Link to="/training/kids">kids batches</Link>.
      </Sub>
      <Chips>
        <span>
          <b>●</b> Online · worldwide
        </span>
        <span>
          <b>●</b> Offline · Madhapur, Hyderabad
        </span>
        <span>
          <b>●</b> Beginner friendly
        </span>
      </Chips>
      <Ctas>
        <Cta href="#training" onClick={goToTraining}>
          Choose your training <ArrowRight size={20} />
        </Cta>
        <Cta2>Book a free demo</Cta2>
      </Ctas>
      <Socials>
        <a href={business.googleBusinessProfile} target="_blank" rel="noreferrer" aria-label="Google Maps">
          <MapPin size={20} />
        </a>
        <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
          <InstagramIcon />
        </a>
        <a href={`mailto:${business.email}`} aria-label="Email">
          <Mail size={20} />
        </a>
      </Socials>
    </Content>

    <ScrollCue href="#training" onClick={goToTraining} aria-label="Scroll down">
      <ChevronDown size={28} />
    </ScrollCue>
  </HeroSection>
);
