const campoTarefa = document.querySelector("#campo-tarefa");
const botaoAdicionar = document.querySelector("#botao-adicionar");
const listaTarefas = document.querySelector("#lista-tarefas");

function adicionarTarefa() {
    const texto = campoTarefa.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa.");
        campoTarefa.focus();
        return;
    }

    const item = document.createElement("li");
    const descricao = document.createElement("span");
    const acoes = document.createElement("div");
    const botaoConcluir = document.createElement("button");
    const botaoExcluir = document.createElement("button");

    descricao.textContent = texto;
    acoes.className = "acoes";

    botaoConcluir.type = "button";
    botaoConcluir.textContent = "Concluir";
    botaoConcluir.className = "botao-concluir";

    botaoExcluir.type = "button";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "botao-excluir";

    botaoConcluir.addEventListener("click", function () {
        item.classList.toggle("concluida");

        if (item.classList.contains("concluida")) {
            botaoConcluir.textContent = "Desfazer";
        } else {
            botaoConcluir.textContent = "Concluir";
        }
    });

    botaoExcluir.addEventListener("click", function () {
        item.remove();
    });

    acoes.append(botaoConcluir, botaoExcluir);
    item.append(descricao, acoes);
    listaTarefas.appendChild(item);

    campoTarefa.value = "";
    campoTarefa.focus();
}

botaoAdicionar.addEventListener("click", adicionarTarefa);

campoTarefa.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
        adicionarTarefa();
    }
});