import { ContentPage } from "@/components/ContentPage";
import { Process } from "@/components/Process";

export default function ProcessPage() {
  return (
    <ContentPage
      kicker="Como funciona"
      title="Um caminho colaborativo, da escuta à verificação dos ajustes."
      description="A equipe reúne informações, conversa com a organização e com as pessoas envolvidas, planeja adaptações e verifica se elas atendem às necessidades identificadas."
    >
      <Process />
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-[1180px] rounded-2xl bg-[#f7f9f8] p-8 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-[#10263e]">
            As adaptações são acompanhadas na prática
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            Os dados de campo apoiam a elaboração de um plano de trabalho com
            atividades, responsáveis, prazos e custos estimados. Depois da
            implantação, a equipe verifica os resultados com as pessoas
            envolvidas e discute os ajustes necessários.
          </p>
        </div>
      </section>
    </ContentPage>
  );
}
