import { Criteria } from "@/components/Criteria";
import { ContentPage } from "@/components/ContentPage";
import { Process } from "@/components/Process";

export default function CriteriaPage() {
  return (
    <ContentPage
      kicker="Critérios de avaliação"
      title="Uma avaliação que considera a experiência de trabalho por inteiro."
      description="Analisamos políticas, práticas e experiências em diferentes dimensões para identificar avanços e oportunidades de melhoria."
    >
      <Criteria />
      <Process />
    </ContentPage>
  );
}
