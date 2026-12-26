export interface FaqItem {
  q: string;
  a: string;
}

export const baseFaqItems: FaqItem[] = [
  {
    q: "O sistema é fácil de usar para quem nunca operou cashless?",
    a: "Sim. O Zpay foi desenvolvido para ser direto e intuitivo. Em poucos minutos de orientação, qualquer pessoa da equipe ou voluntário já consegue selecionar itens, ler o QR Code do cartão e finalizar vendas com segurança.",
  },
  {
    q: "Consigo acompanhar as vendas em tempo real?",
    a: "Sim. Todas as vendas, recargas, saldos e movimentações ficam disponíveis ao vivo no painel, permitindo acompanhar o desempenho de cada barraca ou ponto de venda durante o evento.",
  },
  {
    q: "Como funciona a leitura do cartão nos pontos de venda?",
    a: "O operador seleciona os produtos no aplicativo Zpay e aponta a câmera do celular para o QR Code do cartão do participante (ou digita o código do cartão). O valor é debitado na hora e o saldo é atualizado automaticamente.",
  },
  {
    q: "Recebo relatórios após o término do evento?",
    a: "Sim. Ao final do evento você conta com relatórios detalhados de vendas, produtos e movimentações financeiras, facilitando o fechamento de caixa e a prestação de contas.",
  },
  {
    q: "O Zpay atende eventos pequenos e médios?",
    a: "Sim. O sistema é flexível e se adapta tanto a eventos menores quanto a operações com múltiplos pontos de venda e grande circulação de público.",
  },
  {
    q: "Existe suporte durante o evento?",
    a: "Sim. Nossa equipe acompanha a preparação e oferece suporte durante o evento para garantir que tudo funcione com tranquilidade do início ao fim.",
  },
];

export const stoneFaqItem: FaqItem = {
  q: "O Zpay funciona diretamente na maquininha da Stone?",
  a: "Sim. O Zpay conta com integração para terminais Smart POS da Stone por meio do Stone Partner Program, permitindo realizar recargas no Pix, débito e crédito com saldo creditado automaticamente no cartão cashless e gestão em tempo real.",
};

export function getFaqItems(showStonePartner: boolean): FaqItem[] {
  return showStonePartner
    ? [baseFaqItems[0], stoneFaqItem, ...baseFaqItems.slice(1)]
    : baseFaqItems;
}
