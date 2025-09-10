let lista = [];

function adicionarItem() {
    const input = document.getElementById("produtoInput");
    const produto = input.value.trim();

    if (produto === "") {
        alert("Digite um produto antes de adicionar.");
        return;
    }

    lista.push(produto);
    input.value = "";
    mostrarLista();
}

function mostrarLista() {
    const ul = document.getElementById("listaCompras");
    ul.innerHTML = "";

    lista.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
}

function limpar() {
    lista = [];
    mostrarLista();
}
