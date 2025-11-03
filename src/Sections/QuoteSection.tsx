import { useEffect, useState, useRef } from "react";
import { useScrollReveal } from "../useScrollReveal";

const words = [
  "inovação",
  "criatividade",
  "empatia",
  "acessibilidade",
  "colaboração",
  "diversidade",
];

export default function QuoteSection() {
  const [text, setText] = useState("");
  const [active, setActive] = useState("inovação");
  const [showCursor, setShowCursor] = useState(true);
  const fullText =
    " o que me move é usar a tecnologia pra aproximar pessoas e melhorar a vida de quem a utiliza ";

  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let i = 0;
            setText("");
            const interval = setInterval(() => {
              setText(fullText.slice(0, i));
              i++;
              if (i > fullText.length) clearInterval(interval);
            }, 55);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [fullText]);

  useEffect(() => {
    const blink = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(blink);
  }, []);

  return (
    <section className="quote-section" ref={sectionRef}>
      <div className="section-wrapper">
        <p className="quote-text">
          <span className="quote-marks">”</span>
          {text}
          <span className={`cursor ${showCursor ? "visible" : ""}`}>|</span>
          <span className="quote-marks">”</span>
        </p>

        <div className="quote-pills">
          {words.map((word) => (
            <div
              key={word}
              className={`quote-pill ${
                word === active ? "primary" : "secondary"
              }`}
              onMouseEnter={() => setActive(word)}
            >
              {word}
            </div>
          ))}
        </div>

        <div className="divider-thin"></div>
      </div>
    </section>
  );
}
