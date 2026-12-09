import { Check, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { certificationStyles as s } from "./style";

const dimensions = [
  { level: "Seleção", points: "Etapa 1", text: "Ajustes e comunicação no processo seletivo" },
  { level: "Cotidiano", points: "Etapa 2", text: "Apoios e adaptações no trabalho" },
  { level: "Carreira", points: "Etapa 3", text: "Permanência e desenvolvimento profissional" },
];

export function Certification() {
  return (
    <section id="certificacao" className={s.section}>
      <div className={s.container}>
        <div className={s.visual}>
          <div className={s.imagePanel}>
            <div className={s.peopleShape}>
              <span /><span /><span /><span />
            </div>
            <div className={s.floatBadge}><ShieldCheck className="size-6" /><span className="flex flex-col gap-1"><b>Selo CertificaTEA</b><small>Da seleção ao plano de carreira</small></span></div>
          </div>
        </div>
        <div className={s.copy}>
          <p className={s.kicker}>Avaliação CertificaTEA</p>
          <h2 className={s.title}>Mais clareza sobre os apoios oferecidos no trabalho.</h2>
          <p className={s.description}>O selo avalia práticas e apresenta as condições de cada organização para que profissionais autistas possam comparar ambientes e as empresas identifiquem onde aprimorar seus processos.</p>
          <div className={s.levels}>
            {dimensions.map((item) => (
              <div key={item.level} className={s.level}>
                <span className={s.check}><Check className="size-3.5" /></span>
                <div className="flex flex-col gap-1"><strong>{item.level}</strong><small>{item.points}</small></div>
                <p className="col-start-2 mt-2 sm:col-start-3 sm:mt-0 sm:pl-3">{item.text}</p>
              </div>
            ))}
          </div>
          <Button nativeButton={false} className={s.button} render={<Link href="/solicitar-avaliacao" />}>Solicitar diagnóstico</Button>
        </div>
      </div>
    </section>
  );
}
