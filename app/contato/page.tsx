import Link from "next/link";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { ContentPage } from "@/components/ContentPage";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ContactPage() {
  return (
    <ContentPage
      kicker="Contato"
      title="Vamos conversar sobre inclusão de pessoas autistas no trabalho?"
      description="Empresas, instituições e consultorias de gestão podem conversar com a equipe sobre a proposta de avaliação, os critérios e uma possível colaboração."
    >
      <section className="px-5 py-14 sm:py-20">
        <Card className="mx-auto max-w-2xl border-slate-200 shadow-none">
          <CardHeader>
            <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#eef2df] text-[#18314f]">
              <ClipboardCheck className="size-5" aria-hidden="true" />
            </div>
            <CardTitle className="text-2xl text-[#10263e]">
              Converse sobre uma avaliação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-7 text-slate-600">
              O primeiro contato ajuda a entender as ações de diversidade e
              inclusão já realizadas e os objetivos da organização. Depois, a
              equipe pode apresentar a proposta e discutir um plano de trabalho.
            </p>
            <Link
              href="/solicitar-avaliacao"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#18314f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#244866]"
            >
              Solicitar avaliação <ArrowRight className="size-4" />
            </Link>
          </CardContent>
        </Card>
      </section>
    </ContentPage>
  );
}
