import { Accessibility, BriefcaseBusiness, HeartHandshake, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { criteriaStyles as s } from "./style";

const criteria = [
  { icon: BriefcaseBusiness, title: "Seleção", text: "Informações sobre etapas acessíveis, comunicação durante o processo e ajustes disponíveis em entrevistas." },
  { icon: Accessibility, title: "Dia a dia de trabalho", text: "Apoios, adaptações e formas de comunicação oferecidos para realizar as atividades." },
  { icon: Users, title: "Comunicação e liderança", text: "Expectativas explícitas, orientações combinadas e espaço para perguntas e sugestões." },
  { icon: HeartHandshake, title: "Desenvolvimento profissional", text: "Práticas de permanência, acesso a oportunidades e critérios de crescimento na carreira." },
];

export function Criteria() {
  return (
    <section id="criterios" className={s.section}>
      <div className={s.container}>
        <div className={s.heading}>
          <div>
            <p className={s.kicker}>O que avaliamos</p>
            <h2 className={s.title}>Condições de trabalho que podem ser comparadas</h2>
            <p className={s.intro}>A avaliação pretende mostrar como as práticas de inclusão chegam ao cotidiano, da seleção à permanência e ao desenvolvimento profissional.</p>
          </div>
          <div className={s.visual}>
            <Image
              src="/criterios-trajetoria.svg"
              alt="Ilustração da jornada de trabalho, da seleção ao crescimento profissional."
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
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
