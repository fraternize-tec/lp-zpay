import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Conheça a Política de Privacidade do aplicativo Zpay, desenvolvido pela Fraternize.",
  alternates: {
    canonical: "/privacidade",
  },
};

export default function Privacidade() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px", lineHeight: 1.6 }}>
      <h1>Política de Privacidade — ZPay</h1>
      <p><strong>Última atualização:</strong> fevereiro de 2026</p>

      <p>
        O ZPay respeita a sua privacidade e está comprometido com a proteção dos dados pessoais dos usuários.
        Esta Política de Privacidade explica como coletamos, usamos e protegemos suas informações ao utilizar o aplicativo.
      </p>

      <h2>1. Informações coletadas</h2>
      <h3>a) Dados fornecidos pelo usuário</h3>
      <ul>
        <li>Endereço de e-mail utilizado para login</li>
        <li>Informações necessárias para funcionamento da conta e dos serviços do aplicativo</li>
      </ul>

      <h3>b) Dados coletados automaticamente</h3>
      <ul>
        <li>Identificadores do dispositivo</li>
        <li>Informações de uso do aplicativo</li>
        <li>Registros de acesso e interação</li>
      </ul>

      <p>Esses dados são utilizados exclusivamente para funcionamento, segurança e melhoria do ZPay.</p>

      <h2>2. Uso da câmera</h2>
      <p>
        O ZPay solicita acesso à câmera do dispositivo apenas para leitura de QR Codes relacionados
        a pagamentos, validações ou operações dentro do app. A câmera não é utilizada para gravação
        contínua nem para coleta de imagens ou vídeos fora dessa finalidade.
      </p>

      <h2>3. Armazenamento e processamento de dados</h2>
      <p>
        Os dados do usuário são armazenados e processados em servidores seguros por meio da plataforma Supabase,
        que adota medidas técnicas e organizacionais adequadas de segurança, incluindo criptografia,
        controle de acesso e proteção contra acessos não autorizados.
      </p>

      <h2>4. Compartilhamento de dados</h2>
      <p>
        O ZPay não vende dados pessoais. Os dados podem ser compartilhados apenas quando necessário para
        funcionamento do serviço, cumprimento de obrigações legais ou proteção contra fraudes e uso indevido.
      </p>

      <h2>5. Segurança das informações</h2>
      <p>
        Adotamos práticas de segurança adequadas para proteger seus dados contra acesso não autorizado,
        alteração, divulgação ou destruição. Ainda assim, recomendamos que o usuário proteja suas credenciais de acesso.
      </p>

      <h2>6. Direitos do usuário</h2>
      <p>
        O usuário pode solicitar acesso, correção ou exclusão de seus dados a qualquer momento entrando em contato
        pelo e-mail abaixo.
      </p>

      <h2>7. Retenção de dados</h2>
      <p>
        Os dados são mantidos apenas pelo tempo necessário para funcionamento do serviço,
        cumprimento de obrigações legais e resolução de disputas.
      </p>

      <h2>8. Alterações nesta política</h2>
      <p>
        Esta Política de Privacidade pode ser atualizada periodicamente.
        Recomendamos a revisão regular deste documento.
      </p>

      <h2>9. Contato</h2>
      <p>
        Em caso de dúvidas sobre esta Política de Privacidade ou tratamento de dados:
        <br />
        <strong>E-mail:</strong> fraternize.zpay@gmail.com.br
      </p>
    </main>
  );
}
