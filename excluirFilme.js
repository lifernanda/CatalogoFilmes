const BotaoExcluir = () => {
  const botao = document.createElement("button");
  botao.type = "button";

  const img = document.createElement("img");
  img.src = "Imagens/botaoExcluir.png";
  img.style.width = "28px";
  img.style.height = "28px";


  botao.appendChild(img);

  botao.addEventListener("click", (evento) => {
    const filme = evento.target.closest(".filme");
    filme.remove();
  });

  return botao;
};

export default BotaoExcluir;