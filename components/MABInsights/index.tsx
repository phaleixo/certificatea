import Image from "next/image";

export function MABInsights() {
  return (
    <section className="bg-[#f6f8f3] px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#71811a]">
            Dados e oportunidade
          </p>
          <h2 className="text-4xl leading-tight font-semibold tracking-[-0.035em] text-[#18314f] sm:text-[3rem]">
            Preparar hoje o trabalho de amanhã
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Os dados do Mapa Autismo Brasil ajudam a dimensionar tanto os
            talentos que ainda encontram barreiras quanto a importância de
            preparar as empresas para as próximas gerações.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[24px] border border-slate-200 bg-white p-5 sm:p-7">
            <h3 className="text-2xl font-semibold tracking-tight text-[#18314f]">
              Talentos que poderiam contribuir
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              Na pesquisa, 30% dos respondentes adultos estavam desempregados
              ou sem renda. São pessoas que poderiam contribuir para o
              crescimento das empresas quando encontram oportunidades e
              ambientes acessíveis.
            </p>
            <figure className="mt-6">
              <Image
                src="/mab-empregabilidade.svg"
                alt="Gráfico MAB: 30% dos respondentes adultos estavam desempregados ou sem renda."
                width={720}
                height={440}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-auto w-full"
              />
            </figure>
          </article>

          <article className="rounded-[24px] border border-slate-200 bg-white p-5 sm:p-7">
            <h3 className="text-2xl font-semibold tracking-tight text-[#18314f]">
              Uma nova geração está chegando
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              72,1% dos respondentes tinham até 17 anos. Nos próximos anos,
              parte dessa geração começará a buscar espaço no mercado de trabalho.
              Preparar processos, lideranças e apoios desde já ajuda as
              empresas a recebê-la.
            </p>
            <figure className="mt-6">
              <Image
                src="/mab-faixas-etarias.svg"
                alt="Gráfico de faixas etárias do MAB: 72,1% dos respondentes tinham até 17 anos."
                width={720}
                height={440}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-auto w-full"
              />
            </figure>
          </article>
        </div>
      </div>
    </section>
  );
}
