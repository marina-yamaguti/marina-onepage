import HeaderSection from "./Sections/HeaderSection";
import IntroSection from "./Sections/IntroSection";
import ExperienceEducationSection from "./Sections/ExperienceEducationSection";
import QuoteSection from "./Sections/QuoteSection";
import FutureSection from "./Sections/FutureSection";
import GloboIdSection from "./Sections/GloboIdSection";
import "./index.css";

export default function App() {
  return (
    <main>
      <HeaderSection />
      <IntroSection />
      <ExperienceEducationSection />
      <QuoteSection />
      <FutureSection />
      <GloboIdSection />
    </main>
  );
}
