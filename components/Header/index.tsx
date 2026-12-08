import { Award, Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { headerStyles as s } from "./style";

export function Header() {
  return (
    <header className={s.header}>
      <div className={s.container}>
        <Link href="/" className={s.brand} aria-label="NeuroCert - página inicial">
          <span className={s.brandMark}><Award className="size-5" /></span>
          <span>
            <strong className={s.brandName}>NeuroCert</strong>
            <small className={s.brandTag}>Certificação inclusiva</small>
          </span>
        </Link>
        <nav className={s.nav} aria-label="Navegação principal">
          <Link href="/certificacao" className={s.navLink}>Certificação</Link>
          <Link href="/criterios" className={s.navLink}>Critérios</Link>
          <Link href="/processo" className={s.navLink}>Como funciona</Link>
          <Link href="/empresas" className={s.navLink}>Empresas</Link>
        </nav>
        <div className={s.actions}>
          <Button nativeButton={false} variant="outline" size="sm" className={s.login} render={<Link href="/area-empresa" />}>Área da empresa</Button>
          <Button nativeButton={false} size="sm" className={s.cta} render={<Link href="/solicitar-avaliacao" />}>Solicitar avaliação</Button>
          <Button variant="ghost" size="icon" className={s.menu} aria-label="Abrir menu"><Menu /></Button>
        </div>
      </div>
    </header>
  );
}