"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const consentKey = "certificatea-cookie-consent";
const dismissalEvent = "certificatea-cookie-notice-change";
type ConsentChoice = "all" | "necessary";
let consentForVisit: ConsentChoice | null = null;

function getSnapshot() {
  if (consentForVisit !== null) return false;

  try {
    return window.localStorage.getItem(consentKey) === null;
  } catch {
    return true;
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(dismissalEvent, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(dismissalEvent, onStoreChange);
  };
}

export function CookieNotice() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, () => false);

  function chooseConsent(choice: ConsentChoice) {
    consentForVisit = choice;

    try {
      window.localStorage.setItem(consentKey, choice);
    } catch {}

    window.dispatchEvent(new Event(dismissalEvent));
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Aviso sobre cookies"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-4xl flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 text-[#18314f] shadow-2xl sm:bottom-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
    >
      <p className="text-sm leading-6 text-slate-700">
        Usamos cookies essenciais para o funcionamento e a segurança do site. Atualmente, não usamos cookies de publicidade ou análise comportamental. Escolha se permite cookies não essenciais. Consulte a{" "}
        <Link className="font-semibold text-[#526c32] underline underline-offset-2" href="/privacidade">
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
        <button
          className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#18314f] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526c32]"
          onClick={() => chooseConsent("necessary")}
          type="button"
        >
          Rejeitar todos
        </button>
        <button
          className="rounded-full bg-[#18314f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#244866] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526c32]"
          onClick={() => chooseConsent("all")}
          type="button"
        >
          Aceitar todos
        </button>
      </div>
    </aside>
  );
}