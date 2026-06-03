// ======================================
// JOBFAST - SERVIÇOS
// ======================================

// Recupera usuário logado
const usuarioLogadoServico = JSON.parse(localStorage.getItem("usuarioLogado"));

// Se não estiver logado
if (!usuarioLogadoServico) {
  window.location.href = "index.html";
}

// ======================================
// PUBLICAR SERVIÇO
// ======================================

const formServico = document.getElementById("formServico");

if (formServico) {
  formServico.addEventListener("submit", (e) => {
    e.preventDefault();

    const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

    const novoServico = {
      id: Date.now(),

      usuarioId: usuarioLogadoServico.id,

      nomePublicador: usuarioLogadoServico.nome,
      titulo: document.getElementById("titulo").value,

      descricao: document.getElementById("descricao").value,

      categoria: document.getElementById("categoria").value,

      vagas: document.getElementById("vagas").value,

      valor: document.getElementById("valor").value,

      local: document.getElementById("local").value,

      data: document.getElementById("data").value,

      horario: document.getElementById("horario").value,

      inscritos: [],
    };

    servicos.push(novoServico);

    localStorage.setItem("servicos", JSON.stringify(servicos));

    alert("Serviço publicado com sucesso!");

    window.location.href = "home.html";
  });
}

// ======================================
// INSCREVER EM SERVIÇO
// ======================================

function inscreverServico(idServico) {
  const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

  const servico = servicos.find((s) => s.id === idServico);

  if (!servico) {
    alert("Serviço não encontrado.");
    return;
  }

  if (!servico.inscritos) {
    servico.inscritos = [];
  }

  const jaInscrito = servico.inscritos.find(
    (usuario) => usuario.id === usuarioLogadoServico.id,
  );

  if (jaInscrito) {
    alert("Você já está inscrito neste serviço.");
    return;
  }

  servico.inscritos.push({
    id: usuarioLogadoServico.id,
    nome: usuarioLogadoServico.nome,
    idade: usuarioLogadoServico.idade,
    celular: usuarioLogadoServico.celular,
    email: usuarioLogadoServico.email,
  });
  const notificacoes = JSON.parse(localStorage.getItem("notificacoes")) || [];

  notificacoes.push({
    id: Date.now(),

    usuarioId: servico.usuarioId,

    mensagem: `${usuarioLogadoServico.nome} se candidatou ao serviço "${servico.titulo}".`,

    data: new Date().toLocaleString(),
  });

  localStorage.setItem("notificacoes", JSON.stringify(notificacoes));

  localStorage.setItem("servicos", JSON.stringify(servicos));

  alert("Inscrição realizada com sucesso!");
}
