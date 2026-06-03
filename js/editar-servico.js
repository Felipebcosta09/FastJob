const idServico = Number(localStorage.getItem("servicoEditando"));

const servicos = JSON.parse(localStorage.getItem("servicos")) || [];

const servico = servicos.find((s) => s.id === idServico);

if (!servico) {
  window.location.href = "meus-servicos.html";
}

document.getElementById("titulo").value = servico.titulo;

document.getElementById("descricao").value = servico.descricao;

document.getElementById("vagas").value = servico.vagas;

document.getElementById("valor").value = servico.valor;

document.getElementById("local").value = servico.local;

document.getElementById("editarForm").addEventListener("submit", (e) => {
  e.preventDefault();

  servico.titulo = document.getElementById("titulo").value;

  servico.descricao = document.getElementById("descricao").value;

  servico.vagas = document.getElementById("vagas").value;

  servico.valor = document.getElementById("valor").value;

  servico.local = document.getElementById("local").value;

  localStorage.setItem("servicos", JSON.stringify(servicos));

  alert("Serviço atualizado!");

  window.location.href = "meus-servicos.html";
});
