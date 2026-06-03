let carga = 0;
const capacidadeMax = 1000;

function atualizarTela() {
    document.getElementById("valor").innerText = carga;

    const status = document.getElementById("status");

    if(carga >= capacidadeMax){
        status.innerHTML = "⚠ CAPACIDADE MÁXIMA ATINGIDA";
        status.style.color = "red";
    }else{
        status.innerHTML = "Operação Normal";
        status.style.color = "green";
    }
}

function carregar(){
    if(carga < capacidadeMax){
        carga += 100;

        if(carga > capacidadeMax){
            carga = capacidadeMax;
        }
    }

    atualizarTela();
}

function esvaziar(){
    if(carga > 0){
        carga -= 100;

        if(carga < 0){
            carga = 0;
        }
    }

    atualizarTela();
}

atualizarTela();