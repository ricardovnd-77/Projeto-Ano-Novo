let card = document.getElementById("card");

// Exibir a mensagem caso seja selecionado o 'sim'
document.querySelector("#yes").addEventListener("click", function () {
  let question = document.getElementById("question");
  let message = document.getElementById("answer");

  card.style.backgroundImage =
   // "url('https://img1.picmix.com/output/stamp/normal/5/1/0/1/1171015_f458c.gif')";
  question.style.display = "none";
  message.style.display = "flex";
});

// Movimento aleatório do botão 'não'
document.querySelector("#no").addEventListener("mouseover", function () {
  let width = window.innerWidth - 50;
  let height = window.innerHeight - 50;

  this.style.position = "absolute";
  this.style.top = Math.random() * width + "px";
  this.style.left = Math.random() * height + "px";
});

//imagens 

 const imagens = [
    "foto1.JPEG",
    "foto2.JPEG",
    "foto3.JPEG",
    "foto4.JPEG",
    "foto5.JPEG",
    "foto6.JPEG",
    "foto7.JPEG"
  ];

  const tamanho = 220; // tamanho de cada quadrado em px (teste 44, 56 ou 64)
  const fundo = document.getElementById("fundo-mosaico");

  function montarFundo() {
    const colunas = Math.ceil(window.innerWidth / tamanho);
    const linhas = Math.ceil(window.innerHeight / tamanho);

    fundo.style.gridTemplateColumns = `repeat(${colunas}, ${tamanho}px)`;
    fundo.style.gridTemplateRows = `repeat(${linhas}, ${tamanho}px)`;

    const frag = document.createDocumentFragment();
    for (let linha = 0; linha < linhas; linha++) {
      for (let coluna = 0; coluna < colunas; coluna++) {
        const img = document.createElement("img");
        img.src = imagens[(coluna + linha * 3) % imagens.length];
        img.alt = "";
        frag.appendChild(img);
      }
    }

    fundo.replaceChildren(frag);
  }

  montarFundo();
  window.addEventListener("resize", montarFundo);