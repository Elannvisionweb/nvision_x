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
import Hosts from "./components/sections/Hosts";
import Contact from "./components/sections/Contact";
import { sections } from "@/content/site";

/**
 * nVisionX ’27 — page order agreed with the organising team:
 * hero → about the summit → previous edition highlights → competitions →
 * delegate registration → why attend → tech expo → exhibitor registration →
 * why exhibit → previous sponsors → FAQs → flow of the day →
 * IIT Hyderabad + Elan & nVision → contact.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Highlights />
      <Competitions />
      <Delegate />
      <WhyAttend />
      <TechExpo />
      <ExhibitorRegistration />
      <WhyExhibit />
      <PreviousSponsors />
      <Faqs />
      {sections.showSchedule ? <Schedule /> : null}
      <Hosts />
      <Contact />
    </>
  );
}
