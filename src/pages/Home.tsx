import { Hero } from "../components/Hero";
import {
  AtAGlance,
  ChooseTraining,
  Community,
  HomeFaq,
  Method,
  Offer,
  PlansTimings,
  Programs,
  Reviews,
  SkillsTicker,
} from "../components/home/Sections";
import { Contact } from "../components/Contact";

// Calm hero, fading benefits, intro, the method, choose your training
// (online worldwide / offline Hyderabad), free demo, offer, reviews, community,
// at-a-glance facts, FAQ and contact.
export const Home = () => (
  <>
    <Hero />
    <SkillsTicker />
    <PlansTimings />
    <Method />
    <ChooseTraining />
    <Programs />
    <Offer />
    <Reviews />
    <Community />
    <AtAGlance />
    <HomeFaq />
    <Contact />
  </>
);
