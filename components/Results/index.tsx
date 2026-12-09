import { Quote } from "lucide-react";
import { resultsStyles as s } from "./style";

const profileDetails = [
  { quote: "O perfil poderá informar quais ajustes estão disponíveis durante entrevistas e outras etapas de seleção.", name: "Seleção", role: "Apoios antes da contratação" },
  { quote: "A avaliação pretende descrever como orientações, comunicação e adaptações acontecem no cotidiano.", name: "Dia a dia", role: "Condições para realizar o trabalho" },
  { quote: "Os critérios e as práticas de desenvolvimento ajudarão a entender como a organização apoia a permanência e o crescimento.", name: "Carreira", role: "Permanência e desenvolvimento" },
];

export function Results() {
  return (
    <section id="empresas" className={s.section}>
      <div className={s.container}>
        <div className={s.stats}>
          <div><strong>01</strong><span>seleção</span></div>
          <div><strong>02</strong><span>dia a dia</span></div>
          <div><strong>03</strong><span>desenvolvimento</span></div>
        </div>
        <div className={s.heading}>
          <p className={s.kicker}>Perfis de empresas</p>
          <h2 className={s.title}>Compare os apoios que fazem diferença para você</h2>
        </div>
        <div className={s.grid}>
          {profileDetails.map((item) => (
            <article key={item.name} className={s.card}>
              <Quote className={s.quoteIcon} />
              <p className={s.quote}>“{item.quote}”</p>
              <div className={s.person}><span className={s.avatar}>{item.name.charAt(0)}</span><div className="flex flex-col gap-1"><strong>{item.name}</strong><small>{item.role}</small></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
