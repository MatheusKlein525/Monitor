let pressaoAtual = 0;


const pressao = document.getElementById("pressao");
const mensagem = document.getElementById("mensagem");
const banner = document.getElementById("bannerCritico");

const btnInjetar = document.getElementById("injetar");
const btnEscape = document.getElementById("escape");

btnInjetar.addEventListener("click", () => {

    if (pressaoAtual < 30) {
        pressaoAtual += 5;
        atualizarSistema();
    }

});


btnEscape.addEventListener("click", () => {

    pressaoAtual = 0;

    banner.style.display = "none";
    mensagem.textContent = "";

    btnInjetar.disabled = false;

    atualizarSistema();

});


function atualizarSistema() {

    pressao.textContent = pressaoAtual + " PSI";

    if (pressaoAtual >= 30) {

        pressaoAtual = 30;

        banner.style.display = "flex";

        mensagem.textContent =
        "ERRO FATAL: PRESSÃO MÁXIMA ATINGIDA.";

        btnInjetar.disabled = true;
    }

}