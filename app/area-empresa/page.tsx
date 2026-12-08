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
      title="Acompanhe sua jornada de certificação."
      description="A área da empresa será o espaço para acompanhar as etapas, os documentos e as recomendações da avaliação."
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
                O acesso ao portal ainda não está disponível. Estamos preparando
                esta área para apoiar empresas durante o processo de avaliação.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/solicitar-avaliacao"
                className="inline-flex items-center gap-2 font-semibold text-[#18314f] underline-offset-4 hover:underline"
              >
                Iniciar uma avaliação <ArrowRight className="size-4" />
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
                <li>Acompanhamento das etapas da certificação.</li>
                <li>Organização de documentos e informações da avaliação.</li>
                <li>Acesso a recomendações e próximos passos.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </ContentPage>
  );
}
