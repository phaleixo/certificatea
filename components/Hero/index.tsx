import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { heroStyles as s } from "./style";

export function Hero() {
  return (
    <section className={s.section}>
      <div className={s.blobOne} />
      <div className={s.blobTwo} />
      <div className={s.container}>
        <div className={s.copy}>
          <div className={s.eyebrow}><span className={s.eyebrowDot} /> Certificação para ambientes neuroinclusivos</div>
          <h1 className={s.title}>Sua empresa pode ser um lugar <span>onde todos pertencem.</span></h1>
          <p className={s.description}>
            Avaliamos práticas de contratação, acolhimento e permanência para reconhecer organizações que fazem do ambiente de trabalho um espaço acessível para profissionais autistas.
          </p>
          <div className={s.actions}>
            <Button nativeButton={false} size="lg" className={s.primary} render={<Link href="/certificacao" />}>Conhecer a certificação <ArrowRight /></Button>
            <Button nativeButton={false} variant="outline" size="lg" className={s.secondary} render={<Link href="/criterios" />}>Ver critérios</Button>
          </div>
          
        </div>

        <div className={s.visual}>
          <div className={s.visualGlow} />
          <div className={s.sealCard}>
            <div className={s.sealTop}>NeuroCert</div>
            <div className={s.sealRing}>
              <div className={s.sealInner}>
                <div className={s.infinity}>∞</div>
                <strong>SELO NEUROINCLUSIVA</strong>

              </div>  
            </div>
            <div className={s.sealFoot}>EMPRESA CERTIFICADA • 2026</div>
          </div>
          
          <div className={s.checkCard}><CheckCircle2 className="size-5" /><span><b>Certificação</b><small>Critérios concluídos</small></span></div>
        </div>
      </div>
    </section>
  );
}
