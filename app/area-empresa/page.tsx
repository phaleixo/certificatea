import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, LockKeyhole } from "lucide-react";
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
    >
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[900px] gap-8 md:grid-cols-[1.2fr_.8fr]">
          <Card className="border-slate-200 shadow-none">
            <CardHeader>
              <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#eef2df] text-[#18314f]">
                <LockKeyhole className="size-5" aria-hidden="true" />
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
                <BriefcaseBusiness className="size-5" aria-hidden="true" />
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
