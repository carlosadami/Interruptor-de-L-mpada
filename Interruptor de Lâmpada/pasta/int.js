const lampada = document.getElementById("lampada");

const ligar = document.getElementById("ligar");
const desligar = document.getElementById("desligar");

ligar.addEventListener("click", function(){
    lampada.src = "acesa.png";
});

desligar.addEventListener("click", function(){
    lampada.src = "apagada.png";
});