import { Check, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { certificationStyles as s } from "./style";

const levels = [
  { level: "Início", points: "60–69", text: "Primeiras práticas estruturadas" },
  { level: "Prata", points: "70–84", text: "Ambiente consistentemente inclusivo" },
  { level: "Ouro", points: "85–100", text: "Referência em neuroinclusão" },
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
            <div className={s.floatBadge}><ShieldCheck className="size-6" /><span><b>Certificação válida</b><small>Renovação a cada 2 anos</small></span></div>
          </div>
        </div>
        <div className={s.copy}>
          <p className={s.kicker}>Certificação NeuroCert</p>
          <h2 className={s.title}>Um reconhecimento que gera confiança e transforma culturas.</h2>
          <p className={s.description}>Empresas que atingem o índice mínimo recebem o selo NeuroCert, criado para comunicar compromisso, responsabilidade e práticas verificáveis.</p>
          <div className={s.levels}>
            {levels.map((item) => (
              <div key={item.level} className={s.level}>
                <span className={s.check}><Check className="size-3.5" /></span>
                <div><strong>{item.level}</strong><small>{item.points} pontos</small></div>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <Button nativeButton={false} className={s.button} render={<Link href="/solicitar-avaliacao" />}>Solicitar diagnóstico</Button>
        </div>
      </div>
    </section>
  );
}
