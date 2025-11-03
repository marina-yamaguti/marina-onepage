import { useEffect } from "react";
import Star1 from "../assets/Star1.svg";
import Star2 from "../assets/Star2.svg";
import { useScrollReveal } from "../useScrollReveal";

function Pill({
  icon,
  text,
  variant = "secondary",
}: {
  icon?: string;
  text: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <div className={`pill ${variant}`}>
      {icon && <img src={icon} alt="" className="pill-icon" />}
      <span>{text}</span>
    </div>
  );
}

function ExperienceItem({
  icon,
  year,
  title,
  description,
}: {
  icon: string;
  year: string;
  title: string;
  description: string;
}) {
  return (
    <div className="exp-item">
      <Pill icon={icon} text={year} />
      <div className="exp-text">
        <h3>{title}</h3>
        <p dangerouslySetInnerHTML={{ __html: description }} />
      </div>
    </div>
  );
}

export default function ExperienceEducationSection() {
  useScrollReveal();

  useEffect(() => {
    const items = document.querySelectorAll(
      ".exp-item, .column h2, .skills-title"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            target.classList.remove("visible");
            setTimeout(() => {
              target.classList.add("visible");
            }, Math.random() * 200 + 100);
          } else {
            target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.4 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="experience-section reveal">
      <div className="section-wrapper">
        <div className="divider-thin"></div>

        <div className="exp-grid">
          <div className="column">
            <h2>educação</h2>

            <ExperienceItem
              icon={Star1}
              year="2022 – 2026"
              title="PUCRS"
              description="Bacharelado em <b>Engenharia de Software</b>"
            />
            <ExperienceItem
              icon={Star1}
              year="2025 – 2025"
              title="ENSIMAG"
              description="<b>Intercâmbio</b> em Grenoble, França"
            />
            <ExperienceItem
              icon={Star1}
              year="2022 – 2024"
              title="ULBRA"
              description="Tecnólogo em <b>Design Digital</b>"
            />

            <h3 className="skills-title">skills</h3>
            <div className="skills">
              <Pill text="swift" variant="primary" />
              <Pill text="react" />
              <Pill text="java" />
              <Pill text="git" />
              <Pill text="ci/cd" />
              <Pill text="arquitetura" />
              <Pill text="figma" variant="primary" />
            </div>
          </div>

          <div className="column">
            <h2>experiência</h2>

            <ExperienceItem
              icon={Star2}
              year="2025 – 2025"
              title="Hopcast, França"
              description="<b>iOS Developer</b>"
            />
            <ExperienceItem
              icon={Star2}
              year="2023 – 2024"
              title="Apple Developer Academy"
              description="<b>iOS Developer & WWDC Scholar</b>"
            />
            <ExperienceItem
              icon={Star2}
              year="2024 – 2024"
              title="SAP"
              description="Digitalization Portfolio Program"
            />
            <ExperienceItem
              icon={Star2}
              year="2022 – 2022"
              title="Davint Lab"
              description="Iniciação Científica em <b>UX</b>"
            />
          </div>
        </div>
        <div className="divider-thin"></div>
      </div>
    </section>
  );
}
