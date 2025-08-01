function comprar () {
let tipo = document.getElementById('tipo-ingresso');
let qtd = parseInt(document.getElementById('qtd').value);

if (tipo.value == 'pista'){
    comprarPista(qtd);
} else if (tipo.value == 'superior') {
    comprarSuperior(qtd);
} else {
    comprarInferior(qtd);
}

}

function comprarPista(qtd) {
let qtdPista = parseInt(document.getElementById('qtdPista').value);
if (qtd > qtdPista.textContent) {
    alert('Quantidade indisponível para tipo pista');
} else {
    qtdPista =  qtdPista - qtd;
    document.getElementById('qtdPista').textContent = qtdPista;
    alert('Compra bem sucedida');
}

}

function comprarSuperior(qtd) {
let qtdSuperior = parseInt(document.getElementById('qtd-superior').value);
if (qtd > qtdSuperior) {
    alert('Quantidade indisponível para tipo pista');
} else {
    qtdSuperior =  qtdSuperior - qtd;
    document.getElementById('qtd-superior').textContent = qtdSuperior;
    alert('Compra bem sucedida');
}

}

function comprarInferior(qtd) {
let qtdInferior = parseInt(document.getElementById('qtd-inferior').value);
if (qtd > qtdInferior) {
    alert('Quantidade indisponível para tipo pista');
} else {
    qtdInferior =  qtdInferior - qtd;
    document.getElementById('qtd-inferior').textContent = qtdInferiorr;
    alert('Compra bem sucedida');
}

}