import { Criteria } from "@/components/Criteria";
import { ContentPage } from "@/components/ContentPage";
import { Process } from "@/components/Process";
import Image from "next/image";

export default function CriteriaPage() {
  return (
    <ContentPage
      kicker="Critérios de avaliação"
      title="Critérios conectados à experiência de trabalho por inteiro."
      description="A avaliação considera as condições de seleção, os apoios no dia a dia e as oportunidades de permanência e crescimento, incluindo a experiência das pessoas envolvidas."
      visual={
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
          <Image
            src="/criterios-trajetoria.svg"
            alt="Ilustração da jornada de trabalho, da seleção ao crescimento profissional."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      }
    >
      <Criteria />
      <Process />
    </ContentPage>
  );
}
