import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type ContentPageProps = {
  kicker: string;
  title: string;
  description: string;
  children: ReactNode;
  kickerBadge?: string;
  visual?: ReactNode;
};

export function ContentPage({
  kicker,
  title,
  description,
  children,
  kickerBadge,
  visual,
}: ContentPageProps) {
  return (
    <>
      {/* Mantém cabeçalho, introdução e rodapé consistentes entre as páginas internas. */}
      <Header />
      <main id="main-content" tabIndex={-1} className="scroll-mt-32">
        <section className="bg-[#f7f9f8] px-5 py-16 sm:py-20">
          <div className={`mx-auto max-w-[1180px] ${visual ? "grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]" : ""}`}>
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#526c32]">
                  {kicker}
                </p>
                {kickerBadge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f05e] px-3 py-1 text-xs font-semibold text-[#18314f]">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    {kickerBadge}
                  </span>
                )}
              </div>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[#10263e] sm:text-5xl">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                {description}
              </p>
            </div>
            {visual && <div>{visual}</div>}
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}
