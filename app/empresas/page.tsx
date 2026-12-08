import { Results } from "@/components/Results";
import { ContentPage } from "@/components/ContentPage";

export default function CompaniesPage() {
  return (
    <ContentPage
      kicker="Empresas certificadas"
      title="Reconhecimento que se transforma em práticas melhores."
      description="Veja o impacto que uma avaliação estruturada pode gerar para equipes e organizações comprometidas com ambientes neuroinclusivos."
    >
      <Results />
    </ContentPage>
  );
}
