// ======================================
// SELEÇÃO DE PARTICIPANTES
// ======================================

const idServico = Number(localStorage.getItem("servicoSelecionando"));

const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

const servico = servicos.find((s) => s.id === idServico);

if (!servico) {
  window.location.href = "meus-servicos.html";
}

const listaCandidatos = document.getElementById("listaCandidatos");

const btnSalvar = document.getElementById("btnSalvarSelecao");

// Garante que exista o array
if (!servico.selecionados) {
  servico.selecionados = [];
}

// ======================================
// BLOQUEIA NOVAS ALTERAÇÕES
// ======================================

if (servico.selecionados.length > 0) {
  listaCandidatos.innerHTML = `

<div class="servico-card">

  <h3>
    Participantes já selecionados.
  </h3>

  <p>
    Não é possível alterar esta seleção.
  </p>

</div>

`;

  btnSalvar.style.display = "none";
}

// ======================================
// LISTA CANDIDATOS
// ======================================
else if (!servico.inscritos || servico.inscritos.length === 0) {
  listaCandidatos.innerHTML = `

<div class="sem-servicos">

  <h3>
    Nenhum inscrito.
  </h3>

</div>

`;
} else {
  servico.inscritos.forEach((inscrito) => {
    listaCandidatos.innerHTML += `

  <div class="servico-card">

    <label>

      <input
        type="checkbox"
        class="candidatoCheck"
        value="${inscrito.id}"
      >

      <strong>
        ${inscrito.nome}
      </strong>

      <br>

      📱 ${inscrito.celular}

    </label>

  </div>

`;
  });
}

// ======================================
// SALVAR SELEÇÃO
// ======================================

btnSalvar.addEventListener("click", () => {
  const checks = document.querySelectorAll(".candidatoCheck");

  // Obrigatório selecionar alguém
  if (checks.length === 0) {
    alert("Selecione pelo menos um participante.");

    return;
  }

  const maxVagas = Number(servico.vagas);

  if (checks.length > maxVagas) {
    alert(`Você pode selecionar no máximo ${maxVagas} participante(s).`);

    return;
  }

  servico.selecionados = [];

  checks.forEach((check) => {
    const candidato = servico.inscritos.find(
      (inscrito) => inscrito.id == check.value,
    );

    if (candidato) {
      servico.selecionados.push(candidato);

      const notificacoes =
        JSON.parse(localStorage.getItem("notificacoes")) || [];

      notificacoes.push({
        id: Date.now() + candidato.id,

        usuarioId: candidato.id,

        mensagem: `🎉 Você foi selecionado para o serviço "${servico.titulo}".`,
      });

      localStorage.setItem("notificacoes", JSON.stringify(notificacoes));
    }
  });

  servico.status = "Em andamento";

  localStorage.setItem("servicos", JSON.stringify(servicos));

  alert("Participantes selecionados com sucesso!");

  window.location.href = "meus-servicos.html";
});
