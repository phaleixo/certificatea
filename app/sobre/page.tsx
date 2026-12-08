import { HeartHandshake, Users, Workflow } from "lucide-react";
import { ContentPage } from "@/components/ContentPage";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const commitments = [
  {
    icon: Users,
    title: "Escuta",
    description:
      "Considerar a experiência de profissionais autistas na construção de ambientes de trabalho mais acessíveis.",
  },
  {
    icon: Workflow,
    title: "Prática",
    description:
      "Valorizar mudanças observáveis nos processos, na comunicação e nas relações de trabalho.",
  },
  {
    icon: HeartHandshake,
    title: "Evolução",
    description:
      "Apoiar organizações para que a inclusão seja um compromisso contínuo, e não uma ação isolada.",
  },
];

export default function AboutPage() {
  return (
    <ContentPage
      kicker="Sobre a NeuroCert"
      title="Mais acessibilidade e pertencimento no ambiente de trabalho."
      description="A NeuroCert reconhece organizações que avaliam e desenvolvem práticas para acolher, incluir e apoiar profissionais autistas."
    >
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-3">
          {commitments.map(({ icon: Icon, title, description }) => (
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
