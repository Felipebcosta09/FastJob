// ======================================
// HOME
// ======================================

const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuarioLogado) {
  window.location.href = "index.html";
}

document.getElementById("nomeUsuario").textContent = usuarioLogado.nome;

document.getElementById("cidadeUsuario").textContent = usuarioLogado.localidade;

const totalTrabalhos = document.getElementById("totalTrabalhos");

const notaUsuario = document.getElementById("notaUsuario");

const servicosPublicados = document.getElementById("servicosPublicados");

if (totalTrabalhos) {
  totalTrabalhos.textContent = usuarioLogado.trabalhosConcluidos || 0;
}

if (notaUsuario) {
  notaUsuario.textContent = usuarioLogado.notaMedia || 0;
}

if (servicosPublicados) {
  const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

  const publicados = servicos.filter(
    (servico) => servico.usuarioId === usuarioLogado.id,
  );

  servicosPublicados.textContent = publicados.length;
}
const fotoHome = document.getElementById("fotoHome");

if (fotoHome && usuarioLogado.foto) {
  fotoHome.src = usuarioLogado.foto;
}
// ======================================
// SERVIÇOS
// ======================================

function carregarServicos() {
  const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

  const lista = document.getElementById("listaServicos");

  const busca = document.getElementById("campoBusca").value.toLowerCase();

  const categoria = document.getElementById("filtroCategoria").value;

  lista.innerHTML = "";

  let filtrados = servicos.filter((servico) =>
    servico.titulo.toLowerCase().includes(busca),
  );

  if (categoria) {
    filtrados = filtrados.filter((servico) => servico.categoria === categoria);
  }

  if (filtrados.length === 0) {
    lista.innerHTML = `

            <div class="sem-servicos">

                <h3>
                    Nenhum serviço encontrado
                </h3>

            </div>

        `;

    return;
  }

  filtrados.forEach((servico) => {
    lista.innerHTML += `

                <div class="servico-card">

                    <h3>
                        ${servico.titulo}
                    </h3>

                    <p>
                        ${servico.descricao}
                    </p>

                    <div class="infos-servico">

                        <span>
                            📍 ${servico.local}
                        </span>

                        <span>
                            💰 R$ ${servico.valor}
                        </span>

                        <span>
                            👥 ${servico.vagas} vagas
                        </span>

                    </div>

                    <button
                        class="btn-candidatar"
                        onclick="inscreverServico(${servico.id})"
                    >

                        Quero Trabalhar

                    </button>

                </div>

            `;
  });
}

carregarServicos();

// ======================================
// BUSCA
// ======================================

document
  .getElementById("campoBusca")
  .addEventListener("input", carregarServicos);

document
  .getElementById("filtroCategoria")
  .addEventListener("change", carregarServicos);
