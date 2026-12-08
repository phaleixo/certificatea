import { ContentPage } from "@/components/ContentPage";
import { Process } from "@/components/Process";

export default function ProcessPage() {
  return (
    <ContentPage
      kicker="Como funciona"
      title="Um caminho transparente, do diagnóstico ao acompanhamento."
      description="A avaliação é organizada em etapas para que cada empresa saiba o que será analisado, como se preparar e quais são os próximos passos."
    >
      <Process />
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-[1180px] rounded-2xl bg-[#f7f9f8] p-8 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-[#10263e]">
            O processo também aponta caminhos de evolução
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            Além do resultado da avaliação, a organização recebe orientações
            para fortalecer suas práticas e se preparar para o acompanhamento e
            a renovação da certificação.
          </p>
        </div>
      </section>
    </ContentPage>
  );
}
