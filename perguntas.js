// Perguntas do teste. Para criar outra, copie um bloco { ... } e mude os textos.
//   situacao:   de onde veio a mensagem ou o que está acontecendo
//   mensagem:   o que a pessoa lê ou ouve
//   golpe:      true se é golpe, false se não é
//   explicacao: aparece depois da resposta
//
// Todas as situações são fictícias e servem apenas para praticar.
const perguntas = [
  {
    situacao: "Um número desconhecido, com a foto do seu filho, escreve:",
    mensagem: "Oi, pai! Troquei de número. Pode fazer um Pix para mim? Preciso pagar uma conta urgente.",
    golpe: true,
    explicacao: "Foto não prova quem está escrevendo. Ligue para o número antigo do seu filho antes de fazer qualquer coisa."
  },
  {
    situacao: "Você está no aplicativo do seu banco, que você mesmo abriu. Aparece:",
    mensagem: "Confira os dados antes de confirmar o Pix: nome de quem recebe, instituição e valor.",
    golpe: false,
    explicacao: "Essa conferência é normal quando você abriu o aplicativo e começou o pagamento. Leia o nome e o valor com calma antes de confirmar."
  },
  {
    situacao: "Você está esperando uma encomenda. Chega uma mensagem no WhatsApp com um link:",
    mensagem: "Correios: sua encomenda está retida na alfândega. Pague a taxa para liberar a entrega.",
    golpe: true,
    explicacao: "Mesmo esperando um pacote, não pague por esse link. O logotipo e as cores podem ser copiados. Consulte a encomenda no aplicativo oficial dos Correios."
  },
  {
    situacao: "Alguém liga e diz ser do banco:",
    mensagem: "Há uma compra suspeita na sua conta. Para cancelar, faça agora um Pix para a conta segura que vou informar.",
    golpe: true,
    explicacao: "Um Pix não cancela compra. Desligue e procure o banco pelo aplicativo ou pelo telefone do cartão."
  },
  {
    situacao: "Você acabou de pagar o mercado com o cartão. Aparece um aviso do aplicativo do banco:",
    mensagem: "Compra aprovada: R$ 45,90 em um mercado.",
    golpe: false,
    explicacao: "O valor e o lugar são os da compra que você acabou de fazer, e o aviso não pede senha, código nem pagamento. Se você não reconhecesse a compra, o certo seria abrir o aplicativo do banco e conferir."
  },
  {
    situacao: "Um desconhecido escreve no WhatsApp:",
    mensagem: "Sua entrega está a caminho! Para confirmar, me envie o código de 6 números que chegou por SMS.",
    golpe: true,
    explicacao: "Esse código pode dar acesso à sua conta do WhatsApp. Não envie para ninguém."
  },
  {
    situacao: "Você pediu para trocar a senha no site de uma loja que já usa. Logo depois, chega um e-mail:",
    mensagem: "Recebemos seu pedido de troca de senha. Se não foi você, ignore este e-mail.",
    golpe: false,
    explicacao: "Você acabou de pedir a troca de senha, então a mensagem era esperada. Se ela chegasse sem você pedir, o mais seguro seria abrir o site oficial por conta própria e conferir."
  },
  {
    situacao: "Você recebe uma mensagem com um link. A página se parece com a do Gov.br:",
    mensagem: "Você tem dinheiro a receber do governo. Pague uma pequena taxa para liberar o valor.",
    golpe: true,
    explicacao: "Desconfie de quem cobra para liberar um dinheiro que já seria seu. Veja também se o endereço do site é o oficial. Na dúvida, feche a página e digite você mesmo o endereço do órgão."
  },
  {
    situacao: "Um Pix caiu na sua conta. Um desconhecido escreve:",
    mensagem: "Mandei para você por engano. Pode devolver nesta outra chave? É da minha esposa.",
    golpe: true,
    explicacao: "Pedir a devolução para outra conta é sinal de golpe. Confira o extrato e use a opção de devolver dentro do próprio Pix recebido."
  }
];