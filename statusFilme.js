const BotaoStatus = (statusElemento) => {
  const botao = document.createElement("button");
  botao.type = "button";

  const img = document.createElement("img");
  img.src = "Imagens/botaoStatus.png";
  img.style.width = "28px";
  img.style.height = "28px";

  botao.appendChild(img);

  botao.addEventListener("click", () => {
    if (statusElemento.innerText === "Não assistido") {
      statusElemento.innerText = "Assistido";
      statusElemento.style.color = "green";
    } else {
      statusElemento.innerText = "Não assistido";
      statusElemento.style.color = "red";
    }
  });

  return botao;
};

export default BotaoStatus;