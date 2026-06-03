// ======================================
// NOTIFICAÇÕES
// ======================================

const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuarioLogado) {
  window.location.href = "index.html";
}

const notificacoes = JSON.parse(localStorage.getItem("notificacoes")) || [];

const lista = document.getElementById("listaNotificacoes");

const minhas = notificacoes.filter((n) => n.usuarioId === usuarioLogado.id);

if (minhas.length === 0) {
  lista.innerHTML = `

<div class="sem-servicos">

  <h3>
    Nenhuma notificação
  </h3>

</div>

`;
} else {
  minhas.forEach((notificacao) => {
    lista.innerHTML += `

  <div class="servico-card">

    <p>
      ${notificacao.mensagem}
    </p>

    <small>
      ${notificacao.data || ""}
    </small>

    <br><br>

    <button
      class="btn-candidatar"
      onclick="excluirNotificacao(${notificacao.id})"
    >
      🗑 Excluir
    </button>

  </div>

`;
  });
}

// ======================================
// EXCLUIR NOTIFICAÇÃO
// ======================================

function excluirNotificacao(idNotificacao) {
  let notificacoes = JSON.parse(localStorage.getItem("notificacoes")) || [];

  notificacoes = notificacoes.filter((n) => n.id !== idNotificacao);

  localStorage.setItem("notificacoes", JSON.stringify(notificacoes));

  location.reload();
}
