// ======================================
// DASHBOARD
// ======================================

// Usuário logado
const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

// Proteção
if (!usuarioLogado) {
  window.location.href = "index.html";
}

// ======================================
// ELEMENTOS
// ======================================

const servicosPublicados = document.getElementById("servicosPublicados");

const trabalhosConcluidos = document.getElementById("trabalhosConcluidos");

const notaMedia = document.getElementById("notaMedia");

const participacoesAndamento = document.getElementById(
  "participacoesAndamento",
);

// ======================================
// DADOS
// ======================================

const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

// ======================================
// SERVIÇOS PUBLICADOS
// ======================================

const publicados = servicos.filter(
  (servico) => servico.usuarioId === usuarioLogado.id,
);

servicosPublicados.textContent = publicados.length;

// ======================================
// TRABALHOS CONCLUÍDOS
// ======================================

trabalhosConcluidos.textContent = usuarioLogado.trabalhosConcluidos || 0;

// ======================================
// NOTA MÉDIA
// ======================================

notaMedia.textContent = (usuarioLogado.notaMedia || 0).toFixed(1);

// ======================================
// PARTICIPAÇÕES EM ANDAMENTO
// ======================================

let participacoes = 0;

servicos.forEach((servico) => {
  if (servico.status === "Em andamento") {
    if (
      servico.selecionados &&
      servico.selecionados.some(
        (participante) => participante.id === usuarioLogado.id,
      )
    ) {
      participacoes++;
    }
  }
});

participacoesAndamento.textContent = participacoes;
