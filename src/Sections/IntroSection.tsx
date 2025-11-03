import MyCard from "../assets/MyCard.svg";
import { useScrollReveal } from "../useScrollReveal";

export default function IntroSection() {
  useScrollReveal();

  return (
    <section className="intro-section reveal">
      <div className="intro-text">
        <h1 className="intro-title">oi!</h1>
        <p className="intro-subtitle">
          eu sou a Marina Yamaguti & sou <strong>engenheira de software</strong>{" "}
          com alma de <span className="highlight">designer</span>.
        </p>
        <p className="intro-body">
          Gosto de transformar ideias em experiências digitais que unem
          tecnologia, empatia e propósito. Acredito que código e design são duas
          formas de contar histórias e que, juntos, têm o poder de conectar
          pessoas.
        </p>
      </div>

      <div className="intro-card">
        <img src={MyCard} alt="Marina Geller Yamaguti" />
      </div>
    </section>
  );
}
