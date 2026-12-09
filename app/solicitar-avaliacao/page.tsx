import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ContentPage } from "@/components/ContentPage";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const nextSteps = [
  {
    title: "Converse com a equipe",
    description:
      "Compartilhe as ações de diversidade e inclusão já realizadas e os objetivos que deseja alcançar.",
    icon: (
      <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 12.5v-7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M8 8h8M8 11h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Prepare as informações",
    description:
      "Mapeie práticas de seleção, apoios no cotidiano e oportunidades de desenvolvimento profissional.",
    icon: (
      <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M9 4V3h6v3H9V4ZM9 10l1.5 1.5L13.5 9M9 15l1.5 1.5L13.5 14M16 11.5h.01M16 16.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Inicie o diagnóstico",
    description:
      "Em uma conversa, a equipe apresenta a proposta e ajusta com a organização um possível plano de trabalho.",
    icon: (
      <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8"/>
        <path d="m15.5 15.5 5 5M8 10.5l1.5 1.5 3.5-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function AssessmentPage() {
  return (
    <ContentPage
      kicker="Solicitar avaliação"
      title="Planeje uma avaliação adequada à realidade da sua organização."
      description="Converse com a equipe CertificaTEA sobre as práticas de diversidade e inclusão já existentes, os objetivos da organização e a possibilidade de um projeto de avaliação."
      visual={
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
          <Image
            src="/solicitar-avaliacao.svg"
            alt="Ilustração de uma conversa para planejar uma avaliação organizacional."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      }
    >
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-3">
          {nextSteps.map(({ icon, title, description }) => (
            <Card key={title} className="border-slate-200 shadow-none">
              <CardHeader>
                <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#eef2df] text-[#18314f]">
                  {icon}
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
