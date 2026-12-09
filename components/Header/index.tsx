"use client";

import { Award, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { headerStyles as s } from "./style";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={s.header}>
      <div className={s.container}>
        <Link href="/" className={s.brand} aria-label="CertificaTEA - página inicial" onClick={() => setIsMenuOpen(false)}>
          <span className={s.brandMark}><Award className="size-5" /></span>
          <span>
            <strong className={s.brandName}>CertificaTEA</strong>
            <small className={s.brandTag}>Inclusão no trabalho</small>
          </span>
        </Link>
        <nav className={s.nav} aria-label="Navegação principal">
          <Link href="/certificacao" className={s.navLink}>Avaliação</Link>
          <Link href="/criterios" className={s.navLink}>Critérios</Link>
          <Link href="/processo" className={s.navLink}>Como funciona</Link>
          <Link href="/empresas" className={s.navLink}>Perfis de empresas</Link>
        </nav>
        <div className={s.actions}>
          <Button nativeButton={false} variant="outline" size="sm" className={s.login} render={<Link href="/area-empresa" />}>Área da empresa</Button>
          <Button nativeButton={false} size="sm" className={s.cta} render={<Link href="/solicitar-avaliacao" />}>Solicitar avaliação</Button>
          <Button
            variant="ghost"
            size="icon"
            className={s.menu}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <nav id="mobile-navigation" className={s.mobileNav} aria-label="Navegação mobile">
          <Link href="/certificacao" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Avaliação</Link>
          <Link href="/criterios" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Critérios</Link>
          <Link href="/processo" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Como funciona</Link>
          <Link href="/empresas" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Perfis de empresas</Link>
          <Link href="/area-empresa" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Área da empresa</Link>
          <Link href="/solicitar-avaliacao" className={s.mobileCta} onClick={() => setIsMenuOpen(false)}>Solicitar avaliação</Link>
        </nav>
      )}
    </header>
  );
}