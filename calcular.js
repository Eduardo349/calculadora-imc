function calcularIMC() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const resultado = document.getElementById("resultado");
  const classificacao = document.getElementById("classificacao");

  if (!peso || !altura || altura <= 0) {
    resultado.textContent = "Por favor, insira valores válidos.";
    classificacao.textContent = "";
    return;
  }

  const imc = peso / (altura * altura);
  resultado.textContent = "Seu imc é:" + imc.toFixed(2);

  if (imc < 18.5) {
    classificacao.textContent = "Classificação: Abaixo do peso";
  } else if (imc < 24.9) {
    classificacao.textContent = "Classificação: Peso normal";
  } else if (imc < 29.9) {
    classificacao.textContent = "Classificação: Sobrepeso";
  } else if (imc < 34.9) {
    classificacao.textContent = "Classificação: Obesidade Grau I";
  } else if (imc < 39.9) {
    classificacao.textContent = "Classificação: Obesidade Grau II";
  } else {
    classificacao.textContent = "Classificação: Obesidade Grau III (mórbida)";
  }
}