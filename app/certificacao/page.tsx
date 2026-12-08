import { Certification } from "@/components/Certification";
import { ContentPage } from "@/components/ContentPage";
import { Process } from "@/components/Process";

export default function CertificationPage() {
  return (
    <ContentPage
      kicker="Certificação NeuroCert"
      title="Reconheça práticas que tornam o trabalho mais inclusivo."
      description="Conheça o selo, os níveis de reconhecimento e as etapas para avaliar e desenvolver a neuroinclusão na sua organização."
    >
      <Certification />
      <Process />
    </ContentPage>
  );
}
