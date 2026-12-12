import Image from "next/image";
import { Quote } from "lucide-react";
import { resultsStyles as s } from "./style";

const stages = [
  { icon: "/fase1.svg", level: "Bronze", label: "seleção" },
  { icon: "/fase2.svg", level: "Prata", label: "dia a dia" },
  { icon: "/fase3.svg", level: "Ouro", label: "desenvolvimento" },
];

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
          {stages.map((stage) => (
            <div key={stage.label}>
              <Image src={stage.icon} alt={`Ícone ${stage.label}`} width={108} height={108} />
              <strong className={s.level}>{stage.level}</strong>
              <span className={s.label}>{stage.label}</span>
            </div>
          ))}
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
