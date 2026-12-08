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
      "Entre em contato para compartilhar o contexto da sua organização e tirar dúvidas sobre a certificação.",
  },
  {
    icon: ClipboardCheck,
    title: "Prepare as informações",
    description:
      "Reúna informações sobre políticas, processos de contratação e práticas de apoio às equipes.",
  },
  {
    icon: SearchCheck,
    title: "Inicie o diagnóstico",
    description:
      "A avaliação começa com uma análise das práticas atuais e dos pontos que podem ser aprimorados.",
  },
];

export default function AssessmentPage() {
  return (
    <ContentPage
      kicker="Solicitar avaliação"
      title="Dê o primeiro passo para uma cultura mais neuroinclusiva."
      description="Conheça as etapas iniciais e saiba como conversar com a equipe NeuroCert sobre a avaliação da sua organização."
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
            Quer conhecer os critérios antes de começar?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-300">
            Consulte as dimensões avaliadas e entenda como a certificação
            considera as práticas e a experiência dos profissionais.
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
