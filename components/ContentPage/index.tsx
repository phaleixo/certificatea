import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type ContentPageProps = {
  kicker: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function ContentPage({
  kicker,
  title,
  description,
  children,
}: ContentPageProps) {
  return (
    <>
      {/* Mantém cabeçalho, introdução e rodapé consistentes entre as páginas internas. */}
      <Header />
      <main>
        <section className="bg-[#f7f9f8] px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1180px]">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#526c32]">
              {kicker}
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[#10263e] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              {description}
            </p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}
