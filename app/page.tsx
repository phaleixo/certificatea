import { Certification } from "@/components/Certification";
import { ContentPage } from "@/components/ContentPage";
import { MABInsights } from "@/components/MABInsights";
import { Process } from "@/components/Process";
import Image from "next/image";

export default function Home() {
  return (
    <ContentPage
      kicker="Avaliação CertificaTEA"
      kickerBadge="Selo CertificaTEA"
      title="Torne visíveis as condições de trabalho oferecidas pela sua organização."
      description="O selo CertificaTEA avalia práticas de inclusão de profissionais autistas na seleção, no cotidiano de trabalho e no desenvolvimento profissional, indicando pontos fortes e oportunidades de adaptação. Tornar esses apoios visíveis pode ajudar a organização a atrair talentos autistas. Ambientes diversos, que valorizam diferentes perspectivas e removem barreiras, tendem a favorecer a produtividade das equipes e a gerar maior valor para a sociedade."
      visual={
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
          <Image
            src="/inclusion.jpg"
            alt="Equipe colaborando em torno de uma mesa de trabalho."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18314f]/80 via-transparent to-transparent" />
          <div className="absolute inset-x-6 bottom-6 text-white">
            <p className="text-lg font-semibold">Talentos diversos, impacto coletivo</p>
            <p className="mt-1 text-sm text-white/90">Mais perspectivas para o trabalho e para a sociedade.</p>
          </div>
        </div>
      }
    >
      <Certification />
      <MABInsights />
      <Process />
    </ContentPage>
  );
}
