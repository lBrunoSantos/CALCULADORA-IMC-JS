let nome = document.getElementById("nome");
let altura = document.getElementById("altura");
let peso = document.getElementById("peso");

let valoraltura = altura.value.replace(',', '.');
let valorpeso = peso.value.replace(',', '.');



function calcular() {


}
function mensagem() {
    let valornome = nome.value;
    let valoraltura = altura.value.replace(',', '.');
    let valorpeso = peso.value.replace(',', '.');
    let paragrafo = document.getElementById
        ('resultado')
    let imc = valorpeso / (valoraltura * valoraltura);

    if (imc < 18.5) {
        var valorimc = "está abaixo do peso";
    }
    else if (imc <= 24.9) {
        var valorimc = "está com o peso normal";
    }
    else if (imc <= 29.9) {
        var valorimc = "está Sobrepeso";
    }
    else {
        var valorimc = "está Obeso";
    }
    if (valornome === "" || valoraltura === 0 || valorpeso === 0) {
        paragrafo.innerHTML = "Por favor preencha todos os campos acima"
        return;
    }
    if (/\d/.test(valornome)) {
        paragrafo.innerHTML = "O nome deve ter apenas letras!";
        return;
    }

    if (valoraltura > 3.0 || valoraltura < 0.45) {
        paragrafo.innerHTML = "A altura está fora do limite"
        return;
    }
    if (valorpeso > 250 || valorpeso < 2) {
        paragrafo.innerHTML = "o peso está fora do limite"
        return;
    }

    if (valornome && valoraltura && valorpeso !== "") {
        paragrafo.innerHTML = "Olá " + valornome + ", seu IMC é " + imc.toFixed(1) + " e você " + valorimc;
    }






}


