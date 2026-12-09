import { ArrowRight } from "lucide-react";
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
          <div className={s.eyebrow}><span className={s.eyebrowDot} /> Inclusão de pessoas autistas no trabalho</div>
          <h1 className={s.title}>Encontre condições de trabalho <span>que apoiam seus talentos.</span></h1>
          <p className={s.description}>
            O selo CertificaTEA valoriza empresas que oferecem apoio a profissionais autistas. Para as organizações, fortalece a atração e a permanência de talentos; para os profissionais, torna mais fácil comparar condições na seleção, no dia a dia e na carreira. Equipes diversas ampliam perspectivas, podem favorecer a produtividade e gerar mais valor para a sociedade.
          </p>
          <div className={s.actions}>
            <Button nativeButton={false} size="lg" className={s.primary} render={<Link href="/empresas" />}>Conhecer os perfis <ArrowRight /></Button>
            <Button nativeButton={false} variant="outline" size="lg" className={s.secondary} render={<Link href="/criterios" />}>O que será avaliado</Button>
          </div>
          
        </div>

        <div className={s.visual}>
          <div className={s.visualGlow} />
          <div className={s.sealCard}>
            <div className={s.sealTop}>CertificaTEA</div>
            <div className={s.sealRing}>
              <div className={s.sealInner}>
                <div className={s.infinity}>∞</div>
                <strong>PERFIL DE ACESSIBILIDADE</strong>

              </div>  
            </div>
            <div className={s.sealFoot}>SELEÇÃO • TRABALHO • CARREIRA</div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
