import Link from "next/link";
import { ArrowRight, ClipboardCheck, MessageCircle, SearchCheck } from "lucide-react";
import { ContentPage } from "@/components/ContentPage";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const nextSteps = [
  {
    icon: MessageCircle,
    title: "Converse com a equipe",
    description:
      "Compartilhe as ações de diversidade e inclusão já realizadas e os objetivos que deseja alcançar.",
  },
  {
    icon: ClipboardCheck,
    title: "Prepare as informações",
    description:
      "Mapeie práticas de seleção, apoios no cotidiano e oportunidades de desenvolvimento profissional.",
  },
  {
    icon: SearchCheck,
    title: "Inicie o diagnóstico",
    description:
      "Em uma conversa, a equipe apresenta a proposta e ajusta com a organização um possível plano de trabalho.",
  },
];

export default function AssessmentPage() {
  return (
    <ContentPage
      kicker="Solicitar avaliação"
      title="Planeje uma avaliação adequada à realidade da sua organização."
      description="Converse com a equipe CertificaTEA sobre as práticas de diversidade e inclusão já existentes, os objetivos da organização e a possibilidade de um projeto de avaliação."
    >
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-3">
          {nextSteps.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border-slate-200 shadow-none">
              <CardHeader>
                <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#eef2df] text-[#18314f]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <CardTitle className="text-lg text-[#10263e]">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-slate-600">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-[1180px] rounded-2xl bg-[#10263e] p-8 text-white sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Quer conhecer os critérios propostos?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-300">
            Consulte as dimensões previstas e entenda como a avaliação
            considera as práticas e a experiência de profissionais autistas.
          </p>
          <Link
            href="/criterios"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e7f05e] px-5 py-3 text-sm font-semibold text-[#18314f] transition-colors hover:bg-[#f1f8a2]"
          >
            Ver critérios de avaliação <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </ContentPage>
  );
}
