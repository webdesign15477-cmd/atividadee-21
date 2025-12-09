function calcularIndice(peso, altura) {  
    var indice = peso / (altura * altura);
    var classificacao = "";

    if (indice < 18.5) {
        classificacao = "Magreza";
    } else if (indice >= 18.5 && indice <= 24.9) {
        classificacao = "Normal";
    } else if (indice >= 25.0 && indice <= 29.9) {
        classificacao = "Sobrepeso";
    } else if (indice >= 30.0 && indice <= 39.9) {
        classificacao = "Obesidade";
    } else {
        classificacao = "Obesidade Grave";
    }

    return indice.toFixed(2) + " - " + classificacao;
}

var peso = Number(prompt("Digite seu peso (kg):"));
var altura = Number(prompt("Digite sua altura (m):"));

var resultado = calcularIndice(peso, altura);

document.writeln("Peso: " + peso + "<br>");
document.writeln("Altura: " + altura + "<br>");
document.writeln("Resultado: " + resultado);