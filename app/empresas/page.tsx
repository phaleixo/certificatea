import { Results } from "@/components/Results";
import { ContentPage } from "@/components/ContentPage";

export default function CompaniesPage() {
  return (
    <ContentPage
      kicker="Perfis de empresas"
      title="Compare condições de trabalho, não apenas declarações de inclusão."
      description="A plataforma proposta permitirá consultar os perfis públicos das organizações que optarem por divulgar seus resultados, com informações sobre apoios na seleção, no cotidiano e no desenvolvimento profissional."
    >
      <Results />
    </ContentPage>
  );
}
