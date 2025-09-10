let lista = [];
function adicionarItem(produto) {
  lista.push(produto);
  mostrarLista();
}
function mostrarLista() {
  let ul = document.getElementById("listaCompras");
  ul.innerHTML = "";

  lista.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

function limparLista() {
  lista = [];
  mostrarLista();
}