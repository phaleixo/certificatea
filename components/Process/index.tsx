import { ClipboardCheck, SearchCheck, BadgeCheck, RefreshCw } from "lucide-react";
import { processStyles as s } from "./style";

const steps = [
  { icon: ClipboardCheck, number: "01", title: "Inscrição", text: "A empresa envia informações sobre políticas, processos e práticas internas." },
  { icon: SearchCheck, number: "02", title: "Diagnóstico", text: "Especialistas realizam análise documental e entrevistas com equipes." },
  { icon: BadgeCheck, number: "03", title: "Avaliação", text: "Os critérios são pontuados e a certificação é definida por nível." },
  { icon: RefreshCw, number: "04", title: "Acompanhamento", text: "A organização recebe plano de melhoria e renovação periódica." },
];

export function Process() {
  return (
    <section id="processo" className={s.section}>
      <div className={s.container}>
        <div className={s.heading}>
          <p className={s.kicker}>Como funciona</p>
          <h2 className={s.title}>Um processo claro, respeitoso e orientado a resultados</h2>
        </div>
        <div className={s.grid}>
          {steps.map(({ icon: Icon, number, title, text }) => (
            <article key={title} className={s.step}>
              <div className={s.iconWrap}><Icon className="size-6" /></div>
              <span className={s.number}>{number}</span>
              <h3 className={s.stepTitle}>{title}</h3>
              <p className={s.stepText}>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
