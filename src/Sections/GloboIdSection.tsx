import Box1 from "../assets/box1.svg";
import Box2 from "../assets/box2.svg";
import Box3 from "../assets/box3.svg";
import Box4 from "../assets/box4.svg";
import Icon1 from "../assets/icon1.svg";
import Icon2 from "../assets/icon2.svg";
import Icon3 from "../assets/icon3.svg";
import Icon4 from "../assets/icon4.svg";
import { useScrollReveal } from "../useScrollReveal";

export default function GloboIdSection() {
  const boxes = [
    { box: Box1, icon: Icon1, text: "confiança" },
    { box: Box2, icon: Icon2, text: "colaboração" },
    { box: Box3, icon: Icon3, text: "inovação" },
    { box: Box4, icon: Icon4, text: "pluralidade" },
  ];

  useScrollReveal();

  return (
    <section className="globo-section">
      <div className="globo-grid">
        {boxes.map((b, i) => (
          <div className="globo-box" key={i}>
            <img src={b.box} alt="" className="box-bg" />
            <img src={b.icon} alt="" className="icon" />
            <span className="text">{b.text}</span>
          </div>
        ))}
      </div>

      <div className="globo-text">
        <h2 className="globo-title">globo id</h2>
        <h3 className="globo-subtitle">como me conecto com a área?</h3>
        <p className="globo-body">
          A Plataforma GloboID é o elo que conecta milhões de pessoas ao
          ecossistema digital da Globo com segurança, privacidade e fluidez. Me
          identifico com esse propósito e quero contribuir com um olhar que una
          engenharia, UX e responsabilidade digital!
        </p>
      </div>
    </section>
  );
}
