// ======================================
// CHAT
// ======================================

const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

const servicoId = Number(localStorage.getItem("chatServico"));

if (!servicoId) {
  window.location.href = "home.html";
}

const chatMensagens = document.getElementById("chatMensagens");

const btnEnviar = document.getElementById("btnEnviar");

function carregarMensagens() {
  const mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];

  chatMensagens.innerHTML = "";

  mensagens
    .filter((m) => m.servicoId === servicoId)
    .forEach((mensagem) => {
      chatMensagens.innerHTML += `

<div class="servico-card">

<strong>

${mensagem.remetenteNome}

</strong>

<small>
${mensagem.data}
</small>

<p>

${mensagem.mensagem}

</p>

</div>

`;
    });
}

carregarMensagens();

setInterval(carregarMensagens, 3000);
btnEnviar.addEventListener("click", () => {
  const texto = document.getElementById("mensagem").value.trim();

  if (!texto) {
    return;
  }

  const mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];

  mensagens.push({
    id: Date.now(),

    servicoId,

    remetenteId: usuarioLogado.id,

    remetenteNome: usuarioLogado.nome,

    mensagem: texto,

    data: new Date().toLocaleString(),
  });

  localStorage.setItem("mensagens", JSON.stringify(mensagens));

  document.getElementById("mensagem").value = "";

  carregarMensagens();
});

document.getElementById("mensagem").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    btnEnviar.click();
  }
});
