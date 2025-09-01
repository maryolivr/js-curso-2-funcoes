function exibirOla() {
    console.log('Olá mundo!');
}

exibirOla();

function exbibirOlaNome(nome) {
        console.log(`Olá ${nome}!`);
    }

exbibirOlaNome('Alice');

function calcularDobro(numero) {
    return numero * 2;
}

let resultadoDobro = calcularDobro(5);
console.log(calcularDobro);

function calcularMedia(a, b, c) {
  return (a + b + c) / 3;
}

let media = calcularMedia(4, 7, 10);
console.log(media);

function encontrarMaior(a, b) {
  return a > b ? a : b;
}

let maiorNumero = encontrarMaior(15, 9);
console.log(maiorNumero);

function quadrado(numero) {
  return numero * numero;
}

let resultado = quadrado(2);
console.log(resultado);