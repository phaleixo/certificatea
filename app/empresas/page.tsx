import { Results } from "@/components/Results";
import { ContentPage } from "@/components/ContentPage";
import Image from "next/image";

export default function CompaniesPage() {
  return (
    <ContentPage
      kicker="Perfis de empresas"
      title="Compare condições de trabalho, não apenas declarações de inclusão."
      description="A plataforma proposta permitirá consultar os perfis públicos das organizações que optarem por divulgar seus resultados, com informações sobre apoios na seleção, no cotidiano e no desenvolvimento profissional."
      visual={
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
          <Image
            src="/empresas-perfis.svg"
            alt="Ilustração de um perfil público de empresa com informações sobre seleção, apoios e desenvolvimento."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      }
    >
      <Results />
    </ContentPage>
  );
}
