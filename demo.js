// Demonstração da página inicial: mostra como o app responde (dados de exemplo).
const respostas = {
  leite: ['ok', 'Tem', '2 L de leite integral na geladeira. Vence em 5 dias.'],
  iogurte: ['ok', 'Tem', '4 un de iogurte natural na geladeira. Vence amanhã.'],
  feijao: ['warn', 'Tem pouco', '400 g de feijão no armário. Já dá para pôr na lista.'],
  chocolate: ['bad', 'Não tem', 'Chocolate não está na sua despensa.'],
};
const caixa = document.querySelector('#resposta');
const botoes = document.querySelectorAll('.chips button');
botoes.forEach((b) => b.addEventListener('click', () => {
  const [cor, titulo, texto] = respostas[b.dataset.q];
  botoes.forEach((x) => x.setAttribute('aria-pressed', x === b));
  const v = caixa.querySelector('.v');
  v.className = `v ${cor}`;
  v.textContent = titulo;
  caixa.querySelector('span').textContent = texto;
}));
