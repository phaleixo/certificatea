import { Award, ArrowRight, Globe, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { footerStyles as s } from "./style";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.cta}>
        <div>
          <p className={s.kicker}>Comece agora</p>
          <h2 className={s.title}>Sua empresa está pronta para fazer a diferença?</h2>
        </div>
        <Button nativeButton={false} className={s.button} render={<Link href="/solicitar-avaliacao" />}>Solicitar avaliação <ArrowRight /></Button>
      </div>
      <div className={s.container}>
        <div className={s.brand}>
          <div className={s.brandName}><Award className="size-5" /><strong>NeuroCert</strong></div>
          <p>Reconhecimento para empresas que constroem ambientes de trabalho neuroinclusivos.</p>
        </div>
        <div className={s.links}>
          <div><b>Certificação</b><Link href="/criterios">Critérios</Link><Link href="/processo">Processo</Link><Link href="/empresas">Empresas certificadas</Link></div>
          <div><b>Institucional</b><Link href="/sobre">Sobre nós</Link><Link href="/metodologia">Metodologia</Link><Link href="/contato">Contato</Link></div>
        </div>
        <div className={s.social}>
          <Link href="/" aria-label="Website"><Globe /></Link>
          <Link href="/contato" aria-label="Contato"><Mail /></Link>
        </div>
      </div>
      <div className={s.bottom}><span>© 2026 NeuroCert. Todos os direitos reservados.</span><span>Privacidade · Termos</span></div>
    </footer>
  );
}
