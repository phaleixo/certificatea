"use client";

import { Contrast } from "lucide-react";

const buttonStyles =
  "accessibility-control rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#18314f] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526c32]";

type AccessibilityToolsProps = {
  highContrast: boolean;
  onTextSizeChange: (scale: 50 | 100 | 200) => void;
  onRestoreDefaults: () => void;
  onContrastToggle: () => void;
};

export function AccessibilityTools({
  highContrast,
  onTextSizeChange,
  onRestoreDefaults,
  onContrastToggle,
}: AccessibilityToolsProps) {
  return (
    <div
      role="group"
      aria-label="Opções de visualização"
      className="flex flex-wrap items-center justify-end gap-2"
    >
      <button
        type="button"
        className={buttonStyles}
        aria-label="Definir texto para metade do tamanho padrão"
        onClick={() => onTextSizeChange(50)}
      >
        A−
      </button>
      <button
        type="button"
        className={buttonStyles}
        aria-label="Definir texto para o dobro do tamanho padrão"
        onClick={() => onTextSizeChange(200)}
      >
        A+
      </button>
      <button
        type="button"
        className={buttonStyles}
        aria-label="Restaurar texto e cores padrão"
        onClick={onRestoreDefaults}
      >
        Restaurar
      </button>
      <button
        type="button"
        className={`${buttonStyles} size-9 p-0`}
        aria-label={highContrast ? "Desativar alto contraste" : "Ativar alto contraste"}
        title={highContrast ? "Desativar alto contraste" : "Ativar alto contraste"}
        aria-pressed={highContrast}
        style={highContrast ? { backgroundColor: "#18314f", color: "#e7f05e" } : undefined}
        onClick={onContrastToggle}
      >
        <Contrast className="mx-auto size-5" aria-hidden="true" />
      </button>
    </div>
  );
}
