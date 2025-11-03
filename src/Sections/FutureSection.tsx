import Point1 from "../assets/Point1.svg";
import Point2 from "../assets/Point2.svg";
import Point3 from "../assets/Point3.svg";
import Point4 from "../assets/Point4.svg";
import Point5 from "../assets/Point5.svg";
import { useScrollReveal } from "../useScrollReveal";

export default function FutureSection() {
  useScrollReveal();

  return (
    <section className="future-section">
      <div className="section-wrapper">
        <div className="future-box">
          <h2 className="future-title">
            como me vejo contribuindo para o futuro da Globo...
          </h2>

          <img src={Point1} alt="histórias" className="shape shape1" />
          <img src={Point2} alt="segurança" className="shape shape2" />
          <img src={Point3} alt="humanidade" className="shape shape3" />
          <img src={Point4} alt="inovação" className="shape shape4" />
          <img src={Point5} alt="criatividade" className="shape shape5" />
        </div>
      </div>
    </section>
  );
}
