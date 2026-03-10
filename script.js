import BotaoStatus from "./statusFilme.js";
import BotaoExcluir from "./excluirFilme.js";

const form = document.querySelector(".form-filme");

const criarFilme = (evento) => {

  evento.preventDefault();

  const lista = document.querySelector(".lista-filmes");
  const nomeInput = document.querySelector("#nomeFilme");
  const generoInput = document.querySelector("#genero");

  const nome = nomeInput.value;
  const genero = generoInput.value;

  const filme = document.createElement("div");
  filme.classList.add("filme");

  const titulo = document.createElement("h3");
  titulo.innerText = nome;

  const generoTexto = document.createElement("p");
  generoTexto.innerText = genero;

  const status = document.createElement("span");
  status.classList.add("status");
  status.innerText = "Não assistido";

  filme.appendChild(titulo);
  filme.appendChild(generoTexto);
  filme.appendChild(status);
  filme.appendChild(BotaoStatus(status));
  filme.appendChild(BotaoExcluir());
  lista.appendChild(filme);

  nomeInput.value = "";
  generoInput.value = "";
};

form.addEventListener("submit", criarFilme);