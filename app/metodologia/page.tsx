import { Accessibility, ClipboardCheck, Users } from "lucide-react";
import { ContentPage } from "@/components/ContentPage";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const principles = [
  {
    icon: ClipboardCheck,
    title: "Evidências e processos",
    description:
      "A avaliação considera políticas, documentos e práticas aplicadas no dia a dia da organização.",
  },
  {
    icon: Accessibility,
    title: "Acessibilidade ampla",
    description:
      "São observadas as condições de comunicação, os processos de trabalho e as adaptações disponíveis.",
  },
  {
    icon: Users,
    title: "Experiência das equipes",
    description:
      "A perspectiva de quem vive o ambiente de trabalho contribui para uma análise mais completa.",
  },
];

export default function MethodologyPage() {
  return (
    <ContentPage
      kicker="Metodologia"
      title="Uma avaliação orientada pelo que acontece no cotidiano."
      description="A proposta combina informações da organização, escuta das pessoas envolvidas e verificação das adaptações para identificar barreiras e orientar mudanças."
    >
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border-slate-200 shadow-none">
              <CardHeader>
                <Icon className="mb-2 size-6 text-[#526c32]" aria-hidden="true" />
                <CardTitle className="text-lg text-[#10263e]">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-slate-600">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </ContentPage>
  );
}
