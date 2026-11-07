import Hero from "./components/sections/Hero";
import Delegate from "./components/sections/Delegate";
import About from "./components/sections/About";
import Competitions from "./components/sections/Competitions";
import WhyAttend from "./components/sections/WhyAttend";
import TechExpo from "./components/sections/TechExpo";
import WhyExhibit from "./components/sections/WhyExhibit";
import ExhibitorRegistration from "./components/sections/ExhibitorRegistration";
import Faqs from "./components/sections/Faqs";
import PreviousSponsors from "./components/sections/PreviousSponsors";
import Highlights from "./components/sections/Highlights";
import Schedule from "./components/sections/Schedule";
import Contact from "./components/sections/Contact";

/**
 * nVisionX ’27 — the summit story, in the order set by the content brief:
 * hero → delegates → about → competitions → why attend → tech expo →
 * why exhibit → exhibitor registration → FAQs → previous sponsors →
 * previous edition → flow of the day → contact.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Delegate />
      <About />
      <Competitions />
      <WhyAttend />
      <TechExpo />
      <WhyExhibit />
      <ExhibitorRegistration />
      <Faqs />
      <PreviousSponsors />
      <Highlights />
      <Schedule />
      <Contact />
    </>
  );
}
