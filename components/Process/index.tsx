import { ClipboardCheck, SearchCheck, BadgeCheck, RefreshCw } from "lucide-react";
import { processStyles as s } from "./style";

const steps = [
  { icon: ClipboardCheck, number: "01", title: "Levantamento", text: "A equipe reúne informações sobre práticas de inclusão, barreiras e objetivos da organização." },
  { icon: SearchCheck, number: "02", title: "Escuta e análise", text: "A equipe de campo ouve as pessoas envolvidas e registra como os apoios funcionam na prática." },
  { icon: BadgeCheck, number: "03", title: "Plano de ação", text: "CertificaTEA e empresa definem adaptações, responsáveis, prazos e custos estimados." },
  { icon: RefreshCw, number: "04", title: "Verificação", text: "Após a implantação, os retornos são analisados para avaliar se o apoio atende às necessidades e ajustar o que for preciso." },
];

export function Process() {
  return (
    <section id="processo" className={s.section}>
      <div className={s.container}>
        <div className={s.heading}>
          <p className={s.kicker}>Como funciona</p>
          <h2 className={s.title}>Da escuta à verificação dos apoios</h2>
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
