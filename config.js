// ─────────────────────────────────────────────────────────────
// LINK DA LISTA DE ESPERA
// É o ÚNICO lugar para trocar. Cole o endereço novo entre as aspas,
// salve, e todos os botões do site passam a usar esse link.
// ─────────────────────────────────────────────────────────────
var LISTA_DE_ESPERA = 'https://docs.google.com/forms/d/e/1FAIpQLSclPdHA9_xqgoVXc4haODJVLDlFMztzPC2iAfGx-6kQ8yDutQ/viewform';

document.querySelectorAll('[data-lista]').forEach(function (botao) {
  botao.href = LISTA_DE_ESPERA;
});
