import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ContentPage } from "@/components/ContentPage";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CompanyAreaPage() {
  return (
    <ContentPage
      kicker="Área da empresa"
      title="Um espaço para acompanhar a avaliação e as ações combinadas."
      description="A plataforma está em planejamento. A proposta é reunir os resultados da avaliação, os apoios descritos e o cronograma de adaptações de cada organização."
      visual={
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
          <Image
            src="/area-empresa.svg"
            alt="Ilustração de uma empresa acompanhando resultados e ações em um portal seguro."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      }
    >
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[900px] gap-8 md:grid-cols-[1.2fr_.8fr]">
          <Card className="border-slate-200 shadow-none">
            <CardHeader>
              <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#eef2df] text-[#18314f]">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
                  <path d="M12 16.5V18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </div>
              <CardTitle className="text-2xl text-[#10263e]">
                Portal em preparação
              </CardTitle>
              <CardDescription className="text-base leading-7">
                O acesso à plataforma ainda não está disponível. As
                funcionalidades serão priorizadas após o teste dos perfis e a
                estimativa de custos do piloto.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/solicitar-avaliacao"
                className="inline-flex items-center gap-2 font-semibold text-[#18314f] underline-offset-4 hover:underline"
              >
                Conversar sobre uma avaliação <ArrowRight className="size-4" />
              </Link>
            </CardContent>
          </Card>
          <Card className="border-slate-200 bg-[#f7f9f8] shadow-none">
            <CardHeader>
              <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-white text-[#18314f]">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="7" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M10 11v2h4v-2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                </svg>
              </div>
              <CardTitle className="text-xl text-[#10263e]">
                O que estará disponível
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm leading-6 text-slate-600">
                <li>Consulta à avaliação e às práticas identificadas.</li>
                <li>Planejamento de atividades, responsáveis, prazos e custos.</li>
                <li>Acompanhamento da implantação e verificação dos apoios.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </ContentPage>
  );
}
