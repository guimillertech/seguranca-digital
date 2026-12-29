// ---------- Tamanho da letra ----------
const TAMANHO_MINIMO = 100;
const TAMANHO_MAXIMO = 160;
let tamanho = 118;

function mudarLetra(diferenca) {
  tamanho = Math.min(TAMANHO_MAXIMO, Math.max(TAMANHO_MINIMO, tamanho + diferenca));
  document.documentElement.style.fontSize = tamanho + "%";
  document.getElementById("diminuir").disabled = tamanho === TAMANHO_MINIMO;
  document.getElementById("aumentar").disabled = tamanho === TAMANHO_MAXIMO;
}
document.getElementById("aumentar").addEventListener("click", () => mudarLetra(14));
document.getElementById("diminuir").addEventListener("click", () => mudarLetra(-14));
mudarLetra(0);

// ---------- Teste ----------
const area = document.getElementById("area-quiz");
let atual = 0;   // posição da pergunta na lista
let acertos = 0;

// Cria um elemento com texto. textContent evita interpretar o texto como HTML.
function criar(tag, texto, classe) {
  const elemento = document.createElement(tag);
  if (texto !== undefined) elemento.textContent = texto;
  if (classe) elemento.className = classe;
  return elemento;
}

function criarBotao(texto, aoClicar) {
  const botao = criar("button", texto, "botao");
  botao.type = "button";
  botao.addEventListener("click", aoClicar);
  return botao;
}

// Leva o foco ao novo conteúdo, para que o leitor de tela o anuncie.
function focar(elemento) {
  elemento.tabIndex = -1;
  elemento.focus();
}

// Barra que mostra em que ponto do teste a pessoa está.
function criarProgresso() {
  const barra = criar("progress");
  barra.max = perguntas.length;
  barra.value = atual + 1;
  barra.setAttribute("aria-label", "Progresso do teste");
  return barra;
}

function mostrarInicio() {
  area.replaceChildren(
    criar("p", `São ${perguntas.length} situações fictícias. Leia cada uma e escolha uma resposta. Você pode tentar novamente.`),
    criarBotao("Começar", () => { atual = 0; acertos = 0; mostrarPergunta(); })
  );
}

function mostrarPergunta() {
  const pergunta = perguntas[atual];
  const titulo = criar("h3", `Situação ${atual + 1} de ${perguntas.length}`);
  const acoes = criar("div", "", "acoes");
  acoes.append(
    criarBotao("É golpe", () => responder(true, acoes)),
    criarBotao("Não é golpe", () => responder(false, acoes))
  );
  area.replaceChildren(
    criarProgresso(),
    titulo,
    criar("p", pergunta.situacao),
    criar("p", pergunta.mensagem, "mensagem"),
    acoes
  );
  focar(titulo);
}

function responder(resposta, acoes) {
  const pergunta = perguntas[atual];
  const acertou = resposta === pergunta.golpe;
  if (acertou) acertos++;

  const verdade = pergunta.golpe ? "é golpe" : "não é golpe";
  const resultado = criar("div", "", "resultado " + (acertou ? "acertou" : "errou"));
  const titulo = criar("h3", `${acertou ? "Você acertou" : "Resposta incorreta"}: ${verdade}.`);
  resultado.append(titulo, criar("p", pergunta.explicacao));

  const ultima = atual === perguntas.length - 1;
  resultado.append(criarBotao(ultima ? "Ver resultado" : "Próxima", () => {
    if (ultima) return mostrarFim();
    atual++;
    mostrarPergunta();
  }));

  acoes.replaceWith(resultado); // tira os botões para não responder duas vezes
  focar(titulo);
}

function mostrarFim() {
  const titulo = criar("h3", `Você acertou ${acertos} de ${perguntas.length}.`);
  area.replaceChildren(
    titulo,
    criar("p", "Antes de enviar dinheiro, desconfie de pedidos com pressa e confirme a informação por um canal que você já conhece."),
    criarBotao("Fazer de novo", () => { atual = 0; acertos = 0; mostrarPergunta(); })
  );
  focar(titulo);
}

mostrarInicio();