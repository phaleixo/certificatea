import { Quote } from "lucide-react";
import { resultsStyles as s } from "./style";

const testimonials = [
  { quote: "A certificação nos ajudou a transformar iniciativas isoladas em uma estratégia consistente de inclusão.", name: "Marina Lopes", role: "Diretora de Pessoas" },
  { quote: "O processo trouxe clareza sobre ajustes simples que fizeram uma grande diferença no dia a dia da equipe.", name: "Rafael Souza", role: "Coordenador de Operações" },
];

export function Results() {
  return (
    <section id="empresas" className={s.section}>
      <div className={s.container}>
        <div className={s.stats}>
          <div><strong>150+</strong><span>empresas avaliadas</span></div>
          <div><strong>92%</strong><span>aprovação no processo</span></div>
          <div><strong>12 mil</strong><span>profissionais impactados</span></div>
        </div>
        <div className={s.heading}>
          <p className={s.kicker}>Empresas certificadas</p>
          <h2 className={s.title}>Reconhecimento que se transforma em prática</h2>
        </div>
        <div className={s.grid}>
          {testimonials.map((item) => (
            <article key={item.name} className={s.card}>
              <Quote className={s.quoteIcon} />
              <p className={s.quote}>“{item.quote}”</p>
              <div className={s.person}><span className={s.avatar}>{item.name.charAt(0)}</span><div><strong>{item.name}</strong><small>{item.role}</small></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
