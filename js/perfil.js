// ======================================
// JOBFAST - PERFIL
// ======================================

// Recupera usuário logado
const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

// Proteção
if (!usuarioLogado) {
  window.location.href = "index.html";
}

// ======================================
// ELEMENTOS
// ======================================

const perfilNome = document.getElementById("perfilNome");

const perfilCidade = document.getElementById("perfilCidade");

const perfilIdade = document.getElementById("perfilIdade");

const perfilTrabalhos = document.getElementById("perfilTrabalhos");

const perfilNota = document.getElementById("perfilNota");

const perfilSobre = document.getElementById("perfilSobre");

const btnSalvarPerfil = document.getElementById("btnSalvarPerfil");

const fotoPerfil = document.getElementById("fotoPerfil");

const inputFoto = document.getElementById("inputFoto");

// ======================================
// CARREGA DADOS
// ======================================

if (perfilNome) {
  perfilNome.textContent = usuarioLogado.nome;
}

if (perfilCidade) {
  perfilCidade.textContent = usuarioLogado.localidade;
}

if (perfilIdade) {
  perfilIdade.textContent = usuarioLogado.idade;
}

if (perfilTrabalhos) {
  perfilTrabalhos.textContent = usuarioLogado.trabalhosConcluidos || 0;
}

if (perfilNota) {
  perfilNota.textContent = usuarioLogado.notaMedia || 0;
}

if (perfilSobre) {
  perfilSobre.value = usuarioLogado.sobre || "";
}

// Carrega foto salva
if (usuarioLogado.foto && fotoPerfil) {
  fotoPerfil.src = usuarioLogado.foto;
}

// ======================================
// PREVIEW DA FOTO
// ======================================

if (inputFoto) {
  inputFoto.addEventListener("change", (e) => {
    const arquivo = e.target.files[0];

    if (!arquivo) {
      return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
      fotoPerfil.src = event.target.result;
    };

    reader.readAsDataURL(arquivo);
  });
}

// ======================================
// SALVAR PERFIL
// ======================================

if (btnSalvarPerfil) {
  btnSalvarPerfil.addEventListener("click", () => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const indexUsuario = usuarios.findIndex(
      (usuario) => usuario.id === usuarioLogado.id,
    );

    if (indexUsuario === -1) {
      alert("Erro ao atualizar perfil.");

      return;
    }

    // Atualiza Sobre Mim
    usuarios[indexUsuario].sobre = perfilSobre.value;

    // Atualiza Foto
    usuarios[indexUsuario].foto = fotoPerfil.src;

    // Salva usuários
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Atualiza sessão
    localStorage.setItem(
      "usuarioLogado",
      JSON.stringify(usuarios[indexUsuario]),
    );

    alert("Perfil atualizado com sucesso!");
  });
}
