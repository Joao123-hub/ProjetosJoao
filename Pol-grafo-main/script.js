function finalizarTeste() {
  var totalSim = 0;

  for (var i = 1; i <= 10; i++) {
    var resposta = document.querySelector('input[name="pergunta' + i + '"]:checked');

    if (resposta == null) {
      alert("Responda todas as perguntas! Falta a pergunta " + i);
      return;
    }

    if (resposta.value == "sim") {
      totalSim = totalSim + 1;
    }
  }

  var classificacao = "";
  var mensagem = "";

  if (totalSim < 5) {
    classificacao = "Inocente";
    mensagem = "As evidências apresentadas não indicam envolvimento significativo na ocorrência.";
  } else if (totalSim == 5) {
    classificacao = "Suspeita";
    mensagem = "Foram encontrados indícios que justificam investigação adicional.";
  } else if (totalSim <= 8) {
    classificacao = "Cúmplice";
    mensagem = "A quantidade de evidências sugere possível participação indireta no crime.";
  } else {
    classificacao = "Culpada";
    mensagem = "O nível de envolvimento indicado pelas respostas é extremamente alto.";
  }

  document.getElementById("quantidade").innerHTML = totalSim;
  document.getElementById("classificacao").innerHTML = classificacao;
  document.getElementById("mensagem").innerHTML = mensagem;
  document.getElementById("resultado").style.display = "block";
}
