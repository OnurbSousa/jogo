const maxTentativas = 10;
let numeroSecreto;
let tentativas;

const input = document.getElementById('palpite');
const btnChutar = document.getElementById('btnChutar');
const btnReiniciar = document.getElementById('btnReiniciar');
const msg = document.getElementById('mensagem');
const tentativasRestantes = document.getElementById('tentativasRestantes');

function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  tentativas = 0;
  msg.textContent = '';
  tentativasRestantes.textContent = `Tentativas restantes: ${maxTentativas}`;
  input.value = '';
  input.disabled = false;
  btnChutar.disabled = false;
  btnReiniciar.classList.add('hidden');
  console.log('Número secreto (para teste):', numeroSecreto); // remova se quiser
}

function encerrarJogo(acertou) {
  input.disabled = true;
  btnChutar.disabled = true;
  btnReiniciar.classList.remove('hidden');
  msg.style.color = acertou ? '#2e7d32' : '#c62828';
}

function verificarPalpite() {
  const valor = Number(input.value);
  if (!valor || valor < 1 || valor > 100) {
    msg.textContent = 'Digite um número entre 1 e 100!';
    msg.style.color = '#e65100';
    return;
  }

  tentativas++;
  const restantes = maxTentativas - tentativas;

  if (valor === numeroSecreto) {
    msg.textContent = `Parabéns! Você acertou o número ${numeroSecreto}.`;
    encerrarJogo(true);
    return;
  }

  if (restantes <= 0) {
    msg.textContent = `Suas tentativas acabaram! O número era ${numeroSecreto}.`;
    tentativasRestantes.textContent = 'Tentativas restantes: 0';
    encerrarJogo(false);
    return;
  }

  msg.textContent = valor < numeroSecreto ? 'Tente um número MAIOR!' : 'Tente um número MENOR!';
  msg.style.color = '#333';
  tentativasRestantes.textContent = `Tentativas restantes: ${restantes}`;
  input.focus();
}

btnChutar.addEventListener('click', verificarPalpite);
input.addEventListener('keydown', e => { if (e.key === 'Enter') verificarPalpite(); });
btnReiniciar.addEventListener('click', iniciarJogo);

iniciarJogo();

