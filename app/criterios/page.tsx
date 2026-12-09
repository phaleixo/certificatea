import { Criteria } from "@/components/Criteria";
import { ContentPage } from "@/components/ContentPage";
import { Process } from "@/components/Process";

export default function CriteriaPage() {
  return (
    <ContentPage
      kicker="Critérios de avaliação"
      title="Critérios conectados à experiência de trabalho por inteiro."
      description="A avaliação considera as condições de seleção, os apoios no dia a dia e as oportunidades de permanência e crescimento, incluindo a experiência das pessoas envolvidas."
    >
      <Criteria />
      <Process />
    </ContentPage>
  );
}
