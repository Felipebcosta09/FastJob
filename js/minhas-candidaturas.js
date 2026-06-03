// ======================================
// MINHAS CANDIDATURAS
// ======================================

const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuarioLogado) {
  window.location.href = "index.html";
}

const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

const lista = document.getElementById("listaMinhasCandidaturas");

// ======================================
// FILTRAR CANDIDATURAS
// ======================================

const minhasCandidaturas = servicos.filter((servico) => {
  if (!servico.inscritos) {
    return false;
  }

  return servico.inscritos.some((usuario) => usuario.id === usuarioLogado.id);
});

// ======================================
// SEM CANDIDATURAS
// ======================================

if (minhasCandidaturas.length === 0) {
  lista.innerHTML = `
    <div class="servico-card">
      <h3>
        Você ainda não se candidatou a nenhum serviço.
      </h3>
    </div>
  `;
}

// ======================================
// LISTAR CANDIDATURAS
// ======================================

minhasCandidaturas.forEach((servico) => {
  let selecionado = false;

  if (servico.selecionados) {
    selecionado = servico.selecionados.some(
      (usuario) => usuario.id === usuarioLogado.id,
    );
  }

  let botaoChat = "";

  if (selecionado) {
    botaoChat = `
      <button
        class="btn-candidatar"
        onclick="abrirChat(${servico.id})"
      >
        💬 Abrir Chat
      </button>
    `;
  }

  lista.innerHTML += `
    <div class="servico-card">

      <h3>
        ${servico.titulo}
      </h3>

      <p>
        ${servico.descricao}
      </p>

      <p>
        <strong>Status:</strong>
        ${servico.status || "Aberto"}
      </p>

      <p>
        <strong>Selecionado:</strong>
        ${selecionado ? "✅ Sim" : "⏳ Aguardando seleção"}
      </p>

      ${botaoChat}

    </div>
  `;
});

// ======================================
// CHAT
// ======================================

function abrirChat(idServico) {
  localStorage.setItem("chatServico", idServico);

  window.location.href = "chat.html";
}
