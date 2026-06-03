// ======================================
// JOBFAST - MEUS SERVIÇOS
// ======================================

// Usuário logado
const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

// Proteção
if (!usuarioLogado) {
  window.location.href = "index.html";
}

// Serviços cadastrados
const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

// Apenas serviços do usuário logado
const meusServicos = servicos.filter(
  (servico) => servico.usuarioId === usuarioLogado.id,
);

// Container
const container = document.getElementById("meusServicos");

// ======================================
// CARREGAR SERVIÇOS
// ======================================

function carregarServicos() {
  if (!container) return;

  container.innerHTML = "";

  if (meusServicos.length === 0) {
    container.innerHTML = `
  <div class="servico-card">
    <h3>Você ainda não publicou serviços.</h3>
  </div>
`;

    return;
  }

  meusServicos.forEach((servico) => {
    let botaoConcluir = "";

    if (servico.status === "Em andamento") {
      botaoConcluir = `
    <button
      class="btn-candidatar"
      onclick="concluirServico(${servico.id})"
    >
      Concluir Serviço
    </button>
  `;
    }

    container.innerHTML += `
  <div class="servico-card">

    <h3>${servico.titulo}</h3>

    <p>
      <strong>Status:</strong>
      ${servico.status || "Aberto"}
    </p>

    <p>
      ${servico.descricao || ""}
    </p>

    <div class="infos-servico">

      <span>
        👥 ${(servico.inscritos || []).length} inscritos
      </span>

    </div>

    <button
      class="btn-candidatar"
      onclick="verInscritos(${servico.id})"
    >
      Ver Inscritos
    </button>

    <button
      class="btn-candidatar"
      onclick="selecionarParticipantes(${servico.id})"
    >
      Selecionar Participantes
    </button>

    <button
      class="btn-candidatar"
      onclick="abrirChat(${servico.id})"
    >
      💬 Chat
    </button>

    ${botaoConcluir}

    <button
      class="btn-candidatar"
      onclick="editarServico(${servico.id})"
    >
      Editar Serviço
    </button>

    <button
      class="btn-candidatar"
      onclick="excluirServico(${servico.id})"
    >
      Excluir Serviço
    </button>

  </div>
`;
  });
}

carregarServicos();

// ======================================
// VER INSCRITOS
// ======================================

function verInscritos(idServico) {
  const servico = servicos.find((s) => s.id === idServico);

  if (!servico) return;

  if (!servico.inscritos || servico.inscritos.length === 0) {
    alert("Nenhum inscrito ainda.");

    return;
  }

  let lista = "";

  servico.inscritos.forEach((inscrito) => {
    lista += `Nome: ${inscrito.nome}

Telefone: ${inscrito.celular}

`;
  });

  alert(lista);
}

// ======================================
// EDITAR SERVIÇO
// ======================================

function editarServico(idServico) {
  localStorage.setItem("servicoEditando", idServico);

  window.location.href = "editar-servico.html";
}

// ======================================
// EXCLUIR SERVIÇO
// ======================================

function excluirServico(idServico) {
  const confirmar = confirm("Deseja excluir este serviço?");

  if (!confirmar) return;

  let listaServicos = JSON.parse(localStorage.getItem("servicos")) || [];

  listaServicos = listaServicos.filter((servico) => servico.id !== idServico);

  localStorage.setItem("servicos", JSON.stringify(listaServicos));

  location.reload();
}

// ======================================
// SELECIONAR PARTICIPANTES
// ======================================

function selecionarParticipantes(idServico) {
  localStorage.setItem("servicoSelecionando", idServico);

  window.location.href = "selecionar-candidatos.html";
}

// ======================================
// CONCLUIR SERVIÇO
// ======================================

function concluirServico(idServico) {
  let listaServicos = JSON.parse(localStorage.getItem("servicos")) || [];

  const servico = listaServicos.find((s) => s.id === idServico);

  if (!servico) return;

  servico.status = "Concluído";

  localStorage.setItem("servicos", JSON.stringify(listaServicos));

  localStorage.setItem("servicoAvaliando", idServico);

  window.location.href = "avaliacoes.html";
}

// ======================================
// CHAT
// ======================================

function abrirChat(idServico) {
  localStorage.setItem("chatServico", idServico);

  window.location.href = "chat.html";
}
