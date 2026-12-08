import { Accessibility, BriefcaseBusiness, HeartHandshake, Users } from "lucide-react";
import Link from "next/link";
import { criteriaStyles as s } from "./style";

const criteria = [
  { icon: Users, title: "Cultura e liderança", text: "Ambiente seguro, políticas claras e lideranças preparadas para acolher diferentes formas de trabalhar." },
  { icon: Accessibility, title: "Acessibilidade", text: "Comunicação clara, adaptações físicas e digitais e processos transparentes para todos." },
  { icon: BriefcaseBusiness, title: "Contratação inclusiva", text: "Etapas acessíveis, critérios objetivos e oportunidades reais de desenvolvimento profissional." },
  { icon: HeartHandshake, title: "Apoio e permanência", text: "Mentoria, ajustes individualizados e cuidado contínuo para que talentos possam permanecer e crescer." },
];

export function Criteria() {
  return (
    <section id="criterios" className={s.section}>
      <div className={s.container}>
        <div className={s.heading}>
          <div>
            <p className={s.kicker}>O que avaliamos</p>
            <h2 className={s.title}>Excelência baseada em práticas reais</h2>
          </div>
          <p className={s.intro}>Uma análise completa que combina políticas internas, resultados práticos e a experiência de profissionais autistas no ambiente de trabalho.</p>
        </div>
        <div className={s.grid}>
          {criteria.map(({ icon: Icon, title, text }) => (
            <article key={title} className={s.card}>
              <div className={s.icon}><Icon className="size-6" /></div>
              <h3 className={s.cardTitle}>{title}</h3>
              <p className={s.cardText}>{text}</p>
              <Link href="/processo" className={s.cardLink}>Conhecer o processo <span>→</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
