const nomeUsuario = document.getElementById("usuario");
const senhaUsuario = document.getElementById("senha");
const btnEntrar = document.getElementById("login-btn");

const loginForm = document.getElementById("login-form");
const msgBemVindo = document.getElementById("msgBemVindo");
const textoBemVindo = document.getElementById("usuarioBemVindo");
const btnSair = document.getElementById("logout-btn");

const inputProduto = document.getElementById("produto");
const inputPreco = document.getElementById("preco");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaProdutos = document.getElementById("carrinho-lista");

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function atualizarTela() {
  const usuario = localStorage.getItem("usuario");

  if (usuario) {
    loginForm.classList.add("hidden");
    msgBemVindo.classList.remove("hidden");
    textoBemVindo.innerHTML = `Bem-vindo, ${usuario}!`;
    renderizarCarrinho();
  } else {
    loginForm.classList.remove("hidden");
    msgBemVindo.classList.add("hidden");
  }
}

btnEntrar.addEventListener("click", () => {
  const usuario = nomeUsuario.value;
  const senha = senhaUsuario.value;

  if (usuario && senha) {
    localStorage.setItem("usuario", usuario);

    nomeUsuario.value = "";
    senhaUsuario.value = "";

    atualizarTela();
  } else {
    alert("Preencha todos os campos!");
  }
});

btnSair.addEventListener("click", () => {
  localStorage.removeItem("usuario");
  atualizarTela();
});

btnAdicionar.addEventListener("click", () => {
  const nome = inputProduto.value;
  const preco = inputPreco.value;

  if (nome && preco) {
    const produto = { nome, preco };
    carrinho.push(produto);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    inputProduto.value = "";
    inputPreco.value = "";

    renderizarCarrinho();
  } else {
    alert("Preencha o nome e o preço do produto!");
  }
});

function renderizarCarrinho() {
  listaProdutos.innerHTML = "";

  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  carrinho.forEach((produto, index) => {
    const item = document.createElement("li");

    item.innerHTML = `
      ${produto.nome} - R$ ${produto.preco}
      <button onclick="removerProduto(${index})">Remover</button>
    `;

    listaProdutos.appendChild(item);
  });
}

function removerProduto(index) {
  carrinho.splice(index, 1);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
}

window.addEventListener("storage", (evento) => {
  if (evento.key === "usuario" || evento.key === "carrinho") {
    atualizarTela();
  }
});

atualizarTela();
