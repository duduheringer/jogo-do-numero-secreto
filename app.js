let listaDeNumeroSorteado = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativa = 1;

function exibirTextoNaTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;
   if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function mensagemInicial() {
  exibirTextoNaTela('h1', '🎯 Jogo do Número Secreto');
  exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

mensagemInicial();

function verificarChute() {
  let chute = Number(document.querySelector('input').value);

  if (!chute) {
    exibirTextoNaTela('h1', 'Digite um número válido!');
    return;
  }

  if (chute === numeroSecreto) {
    exibirTextoNaTela('h1', '🎉 Acertou!');

    let palavraTentativa = tentativa > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativa = `Você acertou com ${tentativa} ${palavraTentativa}!`;

    exibirTextoNaTela('p', mensagemTentativa);
    document.getElementById('reiniciar').removeAttribute('disabled');

  } else {
    if (chute > numeroSecreto) {
      exibirTextoNaTela('h1', '⬇️ O número secreto é menor');
    } else {
      exibirTextoNaTela('h1', '⬆️ O número secreto é maior');
    }

    tentativa++;
    limparCampo();
  }
}

function gerarNumeroAleatorio() {
  let numeroEscolhido = Math.floor(Math.random() * numeroLimite) + 1;

  if (listaDeNumeroSorteado.length == numeroLimite) {
    listaDeNumeroSorteado = [];
  }

  if (listaDeNumeroSorteado.includes(numeroEscolhido)) {
    return gerarNumeroAleatorio(); // agora está chamando corretamente
  } else {
    listaDeNumeroSorteado.push(numeroEscolhido); // corrigido push
    return numeroEscolhido;
  }
}

function limparCampo() {
  let campo = document.querySelector('input');
  campo.value = '';
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio();
  limparCampo();
  tentativa = 1;
  mensagemInicial();
  document.getElementById('reiniciar').setAttribute('disabled', true);
}
