// ======================================
// AVALIAÇÕES
// ======================================

const idServico = Number(localStorage.getItem("servicoAvaliando"));

const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

const servico = servicos.find((s) => s.id === idServico);

if (!servico) {
  window.location.href = "meus-servicos.html";
}

const lista = document.getElementById("listaAvaliacoes");
if (!servico.selecionados || servico.selecionados.length === 0) {
  lista.innerHTML = `
  <div class="servico-card">
    <h3>Nenhum participante para avaliar.</h3>
  </div>
`;

  throw new Error("Nenhum participante selecionado.");
}
servico.selecionados.forEach((participante) => {
  lista.innerHTML += `

        <div class="servico-card">

            <h3>

                ${participante.nome}

            </h3>

            <select
                id="nota-${participante.id}"
            >

                <option value="1">
                    ⭐ 1
                </option>

                <option value="2">
                    ⭐⭐ 2
                </option>

                <option value="3">
                    ⭐⭐⭐ 3
                </option>

                <option value="4">
                    ⭐⭐⭐⭐ 4
                </option>

                <option value="5">
                    ⭐⭐⭐⭐⭐ 5
                </option>

            </select>

            <button
                class="btn-candidatar"
                onclick="avaliarUsuario(${participante.id})"
            >

                Salvar Avaliação

            </button>

        </div>

        `;
});
function avaliarUsuario(idUsuario) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuario = usuarios.find((u) => u.id === idUsuario);

  if (!usuario) {
    return;
  }

  if (!usuario.avaliacoesRecebidas) {
    usuario.avaliacoesRecebidas = [];
  }

  if (usuario.avaliacoesRecebidas.includes(idServico)) {
    alert("Este participante já foi avaliado.");

    return;
  }

  const nota = Number(document.getElementById(`nota-${idUsuario}`).value);

  const trabalhos = usuario.trabalhosConcluidos || 0;

  const mediaAtual = usuario.notaMedia || 0;

  const novaMedia = (mediaAtual * trabalhos + nota) / (trabalhos + 1);

  usuario.trabalhosConcluidos = trabalhos + 1;

  usuario.notaMedia = Number(novaMedia.toFixed(1));

  usuario.avaliacoesRecebidas.push(idServico);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Avaliação salva com sucesso!");

  window.location.href = "meus-servicos.html";
}
