const blocos = document.querySelectorAll('div');

blocos.forEach(bloco => {
    const h1 = bloco.querySelector('h1');
    const btnTexto = bloco.querySelector(".btnh1");
    const btnCor = bloco.querySelector(".btncor");
    btnTexto.addEventListener('click', () => {
        h1.textContent = "Texto alterado!";
    });
    btnCor.addEventListener('click', () => {
        bloco.style.color = bloco.style.color === 'red' ? 'greem' : 'red';
    });
});
textoTrocado = false;
corTrocada = false;

if (!textoTrocado && !corTrocada) { 
    btnTexto.addEventListener('click', () => {
        h1.textContent = "Texto alterado!";
        textoTrocado = true;
    });
    btnCor.addEventListener('click', () => {
        bloco.style.color = 'red';
        corTrocada = true;
    });
} else  (textoTrocado && !corTrocada) {
    btnTexto.addEventListener('click', () => {
        
    });