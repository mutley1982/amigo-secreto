const participantes = [];

function adicionarParticipante() {
  const input = document.getElementById("nome");
  const nome = input.value.trim();

  if (nome === "") {
    alert("Digite um nome válido.");
    return;
  }

  if (participantes.includes(nome)) {
    alert("Esse nome já foi adicionado.");
    input.value = "";
    return;
  }

  participantes.push(nome);
  atualizarLista();
  input.value = "";
}

function atualizarLista() {
  const ul = document.getElementById("lista-participantes");
  ul.innerHTML = "";
  participantes.forEach((nome) => {
    const li = document.createElement("li");
    li.textContent = nome;
    ul.appendChild(li);
  });
}

function sortear() {
  if (participantes.length < 3) {
    alert("Adicione pelo menos 3 participantes para sortear.");
    return;
  }

  const sorteio = {};
  const sorteados = [...participantes];

  for (let i = 0; i < participantes.length; i++) {
    const sorteante = participantes[i];
    let possiveis = sorteados.filter((s) => s !== sorteante);

    if (possiveis.length === 0) {
      return sortear(); // Tenta novamente se sobrar apenas o próprio
    }

    const sorteado = possiveis[Math.floor(Math.random() * possiveis.length)];
    sorteio[sorteante] = sorteado;

    const index = sorteados.indexOf(sorteado);
    sorteados.splice(index, 1);
  }

  exibirResultado(sorteio);
}

function exibirResultado(sorteio) {
  const div = document.getElementById("resultado");
  div.innerHTML = "<h3>Resultado do Sorteio:</h3>";

  for (const [de, para] of Object.entries(sorteio)) {
    div.innerHTML += `<p>${de} → ${para}</p>`;
  }
}
