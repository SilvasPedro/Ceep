import BotaoConcluir from "./components/concluirTarefa.js";
import BotaoDeleta from "./components/deletaTarefa.js";

const novaTarefa = document.querySelector('[data-form-button]');

const criarTarefa = (evento) => {
    evento.preventDefault();
    const lista = document.querySelector('[data-list]');
    const input = document.querySelector('[data-form-input]');
    console.log(input.value);

    const tarefa = document.createElement('li');
    tarefa.classList.add('task');
    const conteudo = `<p class="content">${input.value}</p>`;

    tarefa.innerHTML = conteudo;

    tarefa.appendChild(BotaoConcluir());
    tarefa.appendChild(BotaoDeleta());
    lista.appendChild(tarefa);
    input.value = '';
}

novaTarefa.addEventListener('click', criarTarefa);