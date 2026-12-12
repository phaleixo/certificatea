"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { AccessibilityTools } from "@/components/AccessibilityTools";
import { headerStyles as s } from "./style";

const contrastChangeEvent = "certificatea:high-contrast-change";

function subscribeToContrast(onStoreChange: () => void) {
  window.addEventListener(contrastChangeEvent, onStoreChange);
  return () => window.removeEventListener(contrastChangeEvent, onStoreChange);
}

function getContrastSnapshot() {
  return document.body.dataset.highContrast === "true";
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const highContrast = useSyncExternalStore(
    subscribeToContrast,
    getContrastSnapshot,
    () => false,
  );

  function setTextSize(scale: 80 | 100 | 130) {
    const root = document.documentElement;
    root.dataset.textScale = String(scale);
    root.style.fontSize = `${scale}%`;
  }

  function toggleContrast() {
    const enabled = document.body.dataset.highContrast !== "true";
    document.body.dataset.highContrast = String(enabled);
    window.dispatchEvent(new Event(contrastChangeEvent));
  }

  function restoreDefaults() {
    setTextSize(100);
    document.body.dataset.highContrast = "false";
    window.dispatchEvent(new Event(contrastChangeEvent));
  }

  return (
    <>
      <Link
        href="#main-content"
        className="fixed left-4 top-4 z-[60] -translate-y-20 rounded-md bg-[#18314f] px-4 py-3 font-semibold text-white transition-transform focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7f05e]"
      >
        Ir para o conteúdo principal
      </Link>
      <header className={s.header}>
        <div className={s.container}>
          <Link href="/" className={s.brand} aria-label="CertificaTEA - página inicial" onClick={() => setIsMenuOpen(false)}>
            <span className={s.brandMark}><Image src="/logo.svg" alt="" width={32} height={32} /></span>
            <span>
              <strong className={s.brandName}>Certifica<strong className={s.brandAccent}>TEA</strong></strong>
              <small className={s.brandTag}>Inclusão no trabalho</small>
            </span>
          </Link>
          <nav className={s.nav} aria-label="Navegação principal">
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
          <div className="hidden lg:block">
            <AccessibilityTools
              highContrast={highContrast}
              onTextSizeChange={setTextSize}
              onRestoreDefaults={restoreDefaults}
              onContrastToggle={toggleContrast}
            />
          </div>
        </div>
        {isMenuOpen && (
          <nav id="mobile-navigation" className={s.mobileNav} aria-label="Navegação mobile">
            <div className="mb-2 border-b border-slate-100 pb-3 lg:hidden">
              <AccessibilityTools
                highContrast={highContrast}
                onTextSizeChange={setTextSize}
                onRestoreDefaults={restoreDefaults}
                onContrastToggle={toggleContrast}
              />
            </div>
            <Link href="/criterios" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Critérios</Link>
            <Link href="/processo" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Como funciona</Link>
            <Link href="/empresas" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Perfis de empresas</Link>
            <Link href="/area-empresa" className={s.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Área da empresa</Link>
            <Link href="/solicitar-avaliacao" className={s.mobileCta} onClick={() => setIsMenuOpen(false)}>Solicitar avaliação</Link>
          </nav>
        )}
      </header>
    </>
  );
}