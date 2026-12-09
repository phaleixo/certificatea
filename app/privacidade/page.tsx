import { ContentPage } from "@/components/ContentPage";

const sections = [
  {
    title: "1. Quem somos e a quem esta política se aplica",
    paragraphs: [
      "O CertificaTEA é um projeto dedicado à inclusão de profissionais autistas no trabalho. Esta política explica como dados pessoais podem ser tratados durante o acesso a este site e quais são os direitos das pessoas titulares, conforme a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).",
      "A plataforma de perfis, busca de profissionais e contratação de avaliações ainda não está disponível. Esta política descreve as funcionalidades atuais do site e será atualizada antes da oferta de novas funcionalidades que envolvam dados pessoais.",
    ],
  },
  {
    title: "2. Dados tratados neste site",
    paragraphs: [
      "As páginas atuais são informativas e não oferecem cadastro, formulário de contato, envio de currículo ou criação de perfil profissional. Portanto, o site não solicita diretamente dados de identificação, informações de emprego, diagnóstico ou outros dados sensíveis.",
      "Como ocorre em serviços web, a infraestrutura de hospedagem pode processar registros técnicos de acesso, como endereço IP, data e horário, página solicitada e informações do navegador, para entregar o site, prevenir abusos e investigar falhas. Os dados efetivamente registrados e seus prazos de retenção dependem da configuração e das políticas do provedor de hospedagem.",
    ],
  },
  {
    title: "3. Finalidades e bases legais",
    paragraphs: [
      "Os dados técnicos eventualmente tratados são utilizados para disponibilizar e manter o site, proteger sua integridade e diagnosticar problemas. Quando houver tratamento de dados pessoais, ele será limitado ao necessário e amparado por uma hipótese legal aplicável da LGPD, como o legítimo interesse em segurança ou o cumprimento de obrigação legal, conforme o caso.",
      "Se novas funcionalidades passarem a coletar dados, esta política será atualizada e as informações específicas sobre finalidade, base legal e compartilhamentos serão apresentadas antes ou no momento da coleta.",
    ],
  },
  {
    title: "4. Cookies e tecnologias semelhantes",
    paragraphs: [
      "As funcionalidades atuais não utilizam cookies de publicidade nem ferramentas próprias de análise comportamental. Cookies essenciais podem ser necessários para a operação e segurança do site. O aviso permite aceitar todos os cookies ou rejeitar os não essenciais; no momento, não há cookies não essenciais ativos. A escolha é guardada no armazenamento local do navegador e pode ser removida ao limpar os dados do site. Qualquer uso adicional será informado nesta política e, quando necessário, dependerá de consentimento.",
    ],
  },
  {
    title: "5. Compartilhamento e transferência",
    paragraphs: [
      "O CertificaTEA não vende dados pessoais. Dados técnicos poderão ser tratados pelo provedor responsável pela hospedagem e segurança do site, somente na medida necessária à prestação desses serviços e conforme as instruções aplicáveis.",
      "Não há, nas funcionalidades atuais, perfis públicos de profissionais ou busca de candidatos. Qualquer futura publicação ou compartilhamento de dados será precedido de informação clara sobre os dados envolvidos, finalidade, destinatários e base legal.",
    ],
  },
  {
    title: "6. Dados sensíveis e informações sobre autismo",
    paragraphs: [
      "Informações sobre saúde e diagnóstico são dados pessoais sensíveis segundo a LGPD. Este site não solicita laudos, diagnósticos ou histórico de saúde. Recomendamos não enviar essas informações por canais que não tenham sido expressamente indicados para essa finalidade.",
      "Se uma funcionalidade futura precisar tratar dados sensíveis, o CertificaTEA deverá informar previamente sua finalidade, hipótese legal, medidas de proteção e direitos aplicáveis, observando as exigências específicas da LGPD.",
    ],
  },
  {
    title: "7. Segurança e retenção",
    paragraphs: [
      "São adotadas medidas técnicas e organizacionais compatíveis com a natureza do site para reduzir riscos de acesso não autorizado, perda ou uso indevido. Nenhuma transmissão ou armazenamento eletrônico é completamente livre de riscos.",
      "Os registros técnicos eventualmente mantidos serão conservados pelo período necessário à segurança, à operação do site e ao cumprimento de obrigações legais, observadas as políticas do provedor de hospedagem. O prazo específico depende da configuração desse serviço.",
    ],
  },
  {
    title: "8. Direitos das pessoas titulares",
    paragraphs: [
      "Nos termos da LGPD, a pessoa titular pode solicitar confirmação da existência de tratamento e acesso, correção de dados incompletos ou desatualizados, informação sobre compartilhamentos e, quando cabível, anonimização, bloqueio ou eliminação. Também pode solicitar portabilidade, opor-se a tratamento irregular e revogar consentimento quando essa for a base legal utilizada, sem afetar tratamentos anteriores válidos.",
      "Para exercer esses direitos ou esclarecer dúvidas sobre privacidade, acesse a página Contato. Poderemos solicitar informações adicionais para confirmar a identidade da pessoa solicitante e proteger os dados contra divulgação indevida.",
    ],
  },
  {
    title: "9. Atualizações e contato",
    paragraphs: [
      "Esta política poderá ser revisada para refletir mudanças no site, na legislação ou nas práticas de tratamento. A versão vigente será publicada nesta página com a respectiva data de atualização.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <ContentPage
      kicker="Privacidade e proteção de dados"
      title="Política de Privacidade"
      description="Transparência sobre os dados pessoais tratados pelo site CertificaTEA e os direitos garantidos pela legislação brasileira. Última atualização: 9 de dezembro de 2026."
    >
      <section className="px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-[820px] space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-[#10263e]">
                {section.title}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-7 text-slate-600">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </ContentPage>
  );
}