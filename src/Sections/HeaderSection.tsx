import TitleCard from "../assets/TitleCard.svg";
import { useScrollReveal } from "../useScrollReveal";

export default function HeaderSection() {
  useScrollReveal();

  return (
    <section className="header-section active">
      <div className="section-wrapper">
        <div className="header-top">
          <span className="left">Estagiar Globo</span>
          <span className="right">2025</span>
        </div>

        <div className="title">
          <img src={TitleCard} alt="Marina Yamaguti - One Page" />
        </div>

        <div className="divider" />

        {/* Dots */}
        <div className="dot dot-green-1"></div>
        <div className="dot dot-green-2"></div>
        <div className="dot dot-green-3"></div>

        <div className="dot dot-blue-1"></div>
        <div className="dot dot-blue-2"></div>
        <div className="dot dot-blue-3"></div>

        <div className="dot dot-yellow-1"></div>
        <div className="dot dot-yellow-2"></div>
        <div className="dot dot-yellow-3"></div>
      </div>
    </section>
  );
}
