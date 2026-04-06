const lista = document.getElementById('listaClientes');

document.getElementById('btnAdicionar').addEventListener('click', adicionarCliente);

document.addEventListener('DOMContentLoaded', carregarClientes);

function adicionarCliente() {
    const inputNome = document.getElementById('nomeCliente');
    const inputHorario = document.getElementById('horarioCliente');

    const nome = inputNome.value.trim();
    const horario = inputHorario.value;

    if (nome === "" || horario === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let clientes = JSON.parse(localStorage.getItem('clientes')) || [];

    const horarioExiste = clientes.some(c => c.horario === horario);
    if (horarioExiste) {
        alert("Esse horário já está ocupado!");
        return;
    }

    const cliente = { nome, horario };
    clientes.push(cliente);

    localStorage.setItem('clientes', JSON.stringify(clientes));

    renderizarClientes();

    inputNome.value = "";
    inputHorario.value = "";
}

function renderizarClientes() {
    lista.innerHTML = "";

    let clientes = JSON.parse(localStorage.getItem('clientes')) || [];

    clientes.forEach((cliente, index) => {
        const item = document.createElement('li');

        item.innerHTML = `
            ${cliente.nome} - ${cliente.horario}
            <button onclick="removerCliente(${index})">❌</button>
        `;

        lista.appendChild(item);
    });
}

function removerCliente(index) {
    let clientes = JSON.parse(localStorage.getItem('clientes')) || [];

    clientes.splice(index, 1);

    localStorage.setItem('clientes', JSON.stringify(clientes));

    renderizarClientes();
}

function carregarClientes() {
    renderizarClientes();
}