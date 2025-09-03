const jogadorasIniciais = [
  {
    "nome": "Andressa Alves",
    "posicao": "Meio-campo",
    "clube": "Corinthians",
    "foto": "fotoJogadora/AndressaAlvasImage.jpg",
    "gols": 15,
    "assistencias": 10,
    "jogos": 28,
    "favorita": false
  },
  {
    "nome": "Dayana Rodríguez",
    "posicao": "Meio-campo",
    "clube": "Corinthians",
    "foto": "fotoJogadora/DayanaRodríguezImage.jpg",
    "gols": 5,
    "assistencias": 12,
    "jogos": 30,
    "favorita": false
  },
  {
    "nome": "Mariza",
    "posicao": "Zagueira",
    "clube": "Corinthians",
    "foto": "fotoJogadora/MarizaImage.jpg",
    "gols": 2,
    "assistencias": 1,
    "jogos": 32,
    "favorita": false
  },
  {
    "nome": "Thaís Regina",
    "posicao": "Zagueira",
    "clube": "Corinthians",
    "foto": "fotoJogadora/ThaisReginaImage.jpg",
    "gols": 1,
    "assistencias": 2,
    "jogos": 25,
    "favorita": false
  },
  {
    "nome": "Letícia Teles",
    "posicao": "Zagueira",
    "clube": "Corinthians",
    "foto": "fotoJogadora/LeticiaTelesImage.jpeg",
    "gols": 0,
    "assistencias": 0,
    "jogos": 18,
    "favorita": false
  }
];

// Função para inicializar o LocalStorage
function inicializarBanco() {
  if (!localStorage.getItem("jogadoras")) {
    localStorage.setItem("jogadoras", JSON.stringify(jogadorasIniciais));
    console.log("Base de jogadoras criada no LocalStorage!");
  } else {
    console.log("Base já existe no LocalStorage!");
  }
}

// Executa a inicialização ao carregar a página
inicializarBanco();

// Função para pegar jogadoras do LocalStorage
function getJogadoras() {
  return JSON.parse(localStorage.getItem("jogadoras")) || [];
}

// Função para renderizar os cards
function renderizarJogadoras() {
  const container = document.getElementById("lista-jogadoras");
  const jogadoras = getJogadoras();

  container.innerHTML = ""; // limpa antes de renderizar de novo

  jogadoras.forEach((jogadora, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${jogadora.foto}" alt="${jogadora.nome}">
      <h2>${jogadora.nome}</h2>
      <p><strong>Posição:</strong> ${jogadora.posicao}</p>
      <p><strong>Clube:</strong> ${jogadora.clube}</p>
      <p><strong>Gols:</strong> ${jogadora.gols}</p>
      <p><strong>Assistências:</strong> ${jogadora.assistencias}</p>
      <p><strong>Jogos:</strong> ${jogadora.jogos}</p>
    `;

    container.appendChild(card);
  });
}

// Inicialização
inicializarBanco();
renderizarJogadoras();

function renderizarJogadoras() {
  const container = document.getElementById("lista-jogadoras");
  const jogadoras = getJogadoras();

  container.innerHTML = ""; // limpa antes de renderizar

  jogadoras.forEach((jogadora, index) => {
    const card = document.createElement("div");
    card.className = "card";

    // ícone de estrela, preenchido se favorita
    const estrela = jogadora.favorita ? "★" : "☆";

    card.innerHTML = `
      <img src="${jogadora.foto}" alt="${jogadora.nome}">
      <h2>${jogadora.nome}</h2>
      <p><strong>Posição:</strong> ${jogadora.posicao}</p>
      <p><strong>Clube:</strong> ${jogadora.clube}</p>
      <p><strong>Gols:</strong> ${jogadora.gols}</p>
      <p><strong>Assistências:</strong> ${jogadora.assistencias}</p>
      <p><strong>Jogos:</strong> ${jogadora.jogos}</p>
      <button class="favoritar-btn" data-index="${index}">${estrela}</button>
    `;

    container.appendChild(card);
  });

  // adiciona evento aos botões de favoritar
  document.querySelectorAll(".favoritar-btn").forEach(button => {
    button.addEventListener("click", () => {
      const idx = button.dataset.index;
      toggleFavorita(idx);
    });
  });
}

function toggleFavorita(index) {
  const jogadoras = getJogadoras();
  jogadoras[index].favorita = !jogadoras[index].favorita; // alterna true/false
  localStorage.setItem("jogadoras", JSON.stringify(jogadoras)); // salva no LocalStorage
  renderizarJogadoras(); // atualiza a tela
}

