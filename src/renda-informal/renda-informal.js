const usuario = JSON.parse(localStorage.getItem('usuario'));

let clientes = [];

let paginacaoDiv = document.getElementById('paginacao');
let table = document.querySelector('table');
let paginaAtual = 1;
const tamanhoPagina = 12;

const tableClientes = document.getElementById("tabela-clientes");

const tabelaExtrato = document.getElementById('tabela-extrato');
let tabelaExtratoEnvio = [];

const btnNovoCliente = document.getElementById('btn-novo-cliente');
const btnSalvarCliente = document.getElementById('btn-salvar-cliente');
const btnNovaAnaliseCliente = document.getElementById('btn-nova-analise-cliente');
const btnNovoDescarte = document.getElementById('btn-novo-descarte');

const addDescartarContainer = document.getElementById('add-descartar-container');
const addDescartar = document.getElementById('add-descartar');
const btnOkAddDescartar = document.getElementById('btn-ok-add-descartar');
const btnCancelarAddDescartar = document.getElementById('btn-cancelar-add-descartar');

const modalNovoCliente = document.getElementById('modal-novo-cliente');
const nomeClienteModal = document.getElementById('nome-cliente');
const docRawClienteModal = document.getElementById('doc-cliente')
const btnDescartar = document.getElementById('btn-descartar');
const inputContainer = document.getElementById('input-descartar-container');
const inputDescartar = document.getElementById('input-descartar');
const btnOk = document.getElementById('btn-ok-descartar');
let contadorDescartar = 0;
const contadorTextoDescartar = document.getElementById('contador-descartar');
let descartes = [];
const mensagemErroModal = document.getElementById('mensagem-erro-modal');
const btnCancelarClienteModal = document.getElementById('btn-cancelar-modal');
const btnConfirmarClienteModal = document.getElementById('btn-confirmar-modal');

const uploadForm = document.getElementById('upload-form');
const message = document.getElementById('message');
const fileInput = document.getElementById('file-input');
const btnEnviarArquivo = document.getElementById('btn-enviar-arquivo');

const resumoNomeP = document.getElementById('resumo-nome-p');
const resumoNome = document.getElementById('resumo-nome');

const resumoDocumentoP = document.getElementById('resumo-documento-p');
const resumoDocumento = document.getElementById('resumo-documento');

const resumoStatusP = document.getElementById('resumo-status-p');
const resumoStatus = document.getElementById('resumo-status');

const resumoObservacaoP = document.getElementById('resumo-observacao-p');
const resumoObservacao = document.getElementById('resumo-observacao');

const resumoDataP = document.getElementById('resumo-data-p');
const resumoData = document.getElementById('resumo-data');

const resumoBancoP = document.getElementById('resumo-banco-p');
const resumoBanco = document.getElementById('resumo-banco');

const resumoRendaP = document.getElementById('resumo-renda-p');
const resumoRenda = document.getElementById('resumo-renda');

const tabelaDescarteGeral = document.getElementById('tabela-descarte-geral');
const tabelaDescarte = document.getElementById('tabela-descarte');
let tabelaDescarteEnvio = [];

function selecioneCliente (cliente) {

    btnNovoDescarte.style.display = 'inline-block';
    addDescartarContainer.style.display = 'none';
    addDescartar.value = '';

    uploadForm.reset();
    uploadForm.style.display = 'none';
    btnEnviarArquivo.style.display = 'none';

    tabelaDescarteGeral.style.display = 'none';
    tabelaDescarte.innerHTML = '';

    tabelaExtratoEnvio = [];
    tabelaExtrato.innerHTML = '';

    resumoNomeP.style.display = 'block';
    resumoNome.textContent = cliente.nome;

    resumoDocumentoP.style.display = 'block';
    resumoDocumento.textContent = cliente.documento;

    resumoStatusP.style.display = 'block';
    resumoStatus.textContent = cliente.status;

    resumoObservacaoP.style.display = 'block';
    resumoObservacao.value = cliente.observacao;
    resumoObservacao.style.display = 'block';

    resumoDataP.style.display = 'block';
    resumoData.textContent = cliente.ultimaAnalise;

    resumoBancoP.style.display = 'block';
    resumoBanco.textContent = cliente.banco;

    resumoRendaP.style.display = 'block';
    resumoRenda.textContent = cliente.renda;

    if (cliente.descartes.length > 0) {

        tabelaDescarteGeral.style.display = 'block';
        tabelaDescarte.innerHTML = '';
        
        cliente.descartes.forEach((descarte, index) => {

            const row = document.createElement("tr");
            row.className = 'extrato-item';

            const descarteCell = document.createElement("td");
            descarteCell.innerHTML = descarte;

            // célula com o ícone apagar
            const deleteCell = document.createElement("td");
            deleteCell.innerHTML = "🗑️"; // pode trocar por ícone FontAwesome
            deleteCell.style.cursor = "pointer";

            // evento para remover
            deleteCell.addEventListener("click", () => {

                row.remove();

                tabelaDescarteEnvio.splice(index, 1);

                if (tabelaDescarteEnvio.length <= 0) {
                    tabelaDescarteGeral.style.display = 'none';
                }

            });

            row.appendChild(descarteCell);
            row.appendChild(deleteCell);

            tabelaDescarte.appendChild(row);
            tabelaDescarteEnvio.push(descarte);

        });

    }

    cliente.extrato.forEach(dado => {

        const row = document.createElement("tr");
        row.className = 'extrato-item';

        const dataCell = document.createElement("td");
        dataCell.innerHTML = dado.data;

        const descricaoCell = document.createElement("td");
        descricaoCell.innerHTML = dado.descricao;

        const valorCell = document.createElement("td");
        valorCell.textContent = dado.valor;

        tabelaExtratoEnvio.push({
            data: dataCell.textContent,
            descricao: descricaoCell.textContent,
            valor: valorCell.textContent
        });

        row.appendChild(dataCell);
        row.appendChild(descricaoCell);
        row.appendChild(valorCell);

        tabelaExtrato.appendChild(row);

    });

    btnNovaAnaliseCliente.style.display = 'block';

}

function renderPaginacao(totalPaginas) {

    if (!paginacaoDiv) {
        paginacaoDiv = document.createElement('div');
        paginacaoDiv.id = 'paginacao';
        paginacaoDiv.style = 'margin: 16px 0; text-align: center;';
        table.after(paginacaoDiv);
    }

    let html = '<div class="pagination-container">';
    html += `<button class="btn-paginacao" id="paginaAnterior" ${paginaAtual === 1 ? 'disabled' : ''}>&laquo; Anterior</button>`;

    let start = Math.max(1, paginaAtual - 2);
    let end = Math.min(totalPaginas, paginaAtual + 2);
    if (paginaAtual <= 3) end = Math.min(5, totalPaginas);
    if (paginaAtual > totalPaginas - 2) start = Math.max(1, totalPaginas - 4);

    for (let i = start; i <= end; i++) {
        html += `<button class="btn-paginacao ${i === paginaAtual ? 'active' : ''}" data-pagina="${i}">${i}</button>`;
    }

    html += `<button class="btn-paginacao" id="paginaProxima" ${paginaAtual === totalPaginas ? 'disabled' : ''}>Próxima &raquo;</button>`;
    html += `</div>`;

    paginacaoDiv.innerHTML = html;

    document.getElementById('paginaAnterior').onclick = function () {
        if (paginaAtual > 1) {
            paginaAtual--;
            renderClients();
        }
    };
    document.getElementById('paginaProxima').onclick = function () {
        if (paginaAtual < totalPaginas) {
            paginaAtual++;
            renderClients();
        }
    };

    paginacaoDiv.querySelectorAll('.btn-paginacao[data-pagina]').forEach(btn => {
        btn.onclick = function () {
            const pagina = parseInt(this.getAttribute('data-pagina'));
            if (pagina !== paginaAtual) {
                paginaAtual = pagina;
                renderClients();
            }
        };
    });

}

function renderClients(clientsToRender = clientes) {

    if (!tableClientes) {
        console.error('Elemento #tabela-clientes não encontrado.');
        return;
    }

    tableClientes.innerHTML = '';

    const totalPaginas = Math.ceil(clientsToRender.length / tamanhoPagina);
    paginaAtual = Math.min(Math.max(1, paginaAtual), totalPaginas);

    const inicio = (paginaAtual - 1) * tamanhoPagina;
    const fim = inicio + tamanhoPagina;
    const paginaClientes = clientsToRender.slice(inicio, fim);

    paginaClientes.forEach(cliente => {

        const row = document.createElement("tr");
        row.className = 'parametro-item';

        const nomeCell = document.createElement("td");
        nomeCell.textContent = cliente.nome;

        const documentoCell = document.createElement("td");
        documentoCell.textContent = cliente.documento;

        const ultimaAnaliseCell = document.createElement("td");
        ultimaAnaliseCell.textContent = cliente.ultimaAnalise;

        const bancoCell = document.createElement("td");
        bancoCell.textContent = cliente.banco;

        const rendaCell = document.createElement("td");
        rendaCell.textContent = cliente.renda;

        const statusCell = document.createElement("td");
        statusCell.textContent = cliente.status;

        row.appendChild(nomeCell);
        row.appendChild(documentoCell);
        row.appendChild(ultimaAnaliseCell);
        row.appendChild(bancoCell);
        row.appendChild(rendaCell);
        row.appendChild(statusCell);

        row.addEventListener('click', () => {
            selecioneCliente(cliente);
        });

        tableClientes.appendChild(row);

    });

    renderPaginacao(totalPaginas);

}

async function fetchClientes() {

    if (tableClientes) {

        tableClientes.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; padding: 12px;">
                        <i class="fas fa-spinner fa-spin" style="color:#17a2b8;"></i> Carregando clientes...
                    </td>
                </tr>
            `;

    }

    try {

        console.log(usuario);
        const response = await fetch(`https://omega-ledger-mvp-backend.onrender.com/api/informal?operador=${usuario.userId}`);

        if (!response.ok) {
            const errorMessage = response.status === 404 ? 'API endpoint não encontrado.' :
                response.status === 403 ? 'Acesso não autorizado.' :
                    response.status === 500 ? 'Erro interno do servidor.' :
                        'Erro ao carregar usuários.';
            throw new Error(errorMessage);
        }

        clientes = await response.json();

        if (clientes.length === 0) {

            tableClientes.innerHTML = `
                    <tr>
                        <td colspan="6" style="text-align:center; padding: 12px; color: #6c757d;">
                            <i class="fas fa-inbox"></i> Nenhum cliente encontrado.
                        </td>
                    </tr>
                `;

            return;

        }

        renderClients();

    } catch (error) {

        if (tableClientes) {

            tableClientes.innerHTML = `
                    <tr>
                        <td colspan="6" style="text-align:center; padding: 12px; color: #dc3545;">
                            <i class="fas fa-exclamation-triangle"></i> Erro ao carregar: ${error.message}
                        </td>
                    </tr>
                `;

        }

        console.error('Erro ao buscar clientes:', error);

    }

}

(async function () {
    await fetchClientes();
})();

function clearAllFields() {

    tabelaExtrato.innerHTML = '';
    tabelaExtratoEnvio = [];

    nomeClienteModal.value = '';
    docRawClienteModal.value = '';
    mensagemErroModal.textContent = '';
    contadorDescartar = 0;
    contadorTextoDescartar.textContent = `Total de Créditos a Descartar: ${contadorDescartar}`;
    descartes = [];

    uploadForm.reset();
    message.textContent = '';
    btnEnviarArquivo.style.display = 'none';
    uploadForm.style.display = 'none';

    resumoNomeP.style.display = 'none';
    resumoNome.textContent = '';

    resumoDocumentoP.style.display = 'none';
    resumoDocumento.textContent = '';

    resumoStatusP.style.display = 'none';
    resumoStatus.textContent = '';

    resumoObservacaoP.style.display = 'none';
    resumoObservacao.style.display = 'none';
    resumoObservacao.value = '';

    resumoDataP.style.display = 'none';
    resumoData.textContent = '';

    resumoBancoP.style.display = 'none';
    resumoBanco.textContent = '';

    resumoRendaP.style.display = 'none';
    resumoRenda.textContent = '';

    tabelaDescarteEnvio = [];
    tabelaDescarte.innerHTML = '';
    tabelaDescarteGeral.style.display = 'none';

    btnNovaAnaliseCliente.style.display = 'none';
    btnSalvarCliente.style.display = 'none';
    btnNovoDescarte.style.display = 'none';
    addDescartarContainer.style.display = 'none';
    addDescartar.value = '';

}

btnNovoCliente.addEventListener('click', () => {

    clearAllFields();
    modalNovoCliente.classList.remove('hidden');

});

btnDescartar.addEventListener('click', () => {

    btnDescartar.style.display = 'none';
    inputContainer.style.display = 'block';

    inputDescartar.focus();

});

btnOk.addEventListener('click', () => {

    const texto = inputDescartar.value.trim();

    if (texto !== "") {
        contadorDescartar++;
        descartes.push(texto);
        contadorTextoDescartar.textContent = `Total de Créditos a Descartar: ${contadorDescartar}`;
    }

    inputDescartar.value = '';
    inputContainer.style.display = 'none';

    btnDescartar.style.display = 'inline-block';

});

btnCancelarClienteModal.addEventListener('click', () => {

    modalNovoCliente.classList.add('hidden');

    nomeClienteModal.value = '';
    docRawClienteModal.value = '';

    mensagemErroModal.textContent = '';

    contadorDescartar = 0;

    contadorTextoDescartar.textContent = `Total de Créditos a Descartar: ${contadorDescartar}`;

    descartes = [];

});

btnConfirmarClienteModal.addEventListener('click', () => {

    const docNumeros = docRawClienteModal.value.trim().replace(/[^\d]+/g, '');

    mensagemErroModal.textContent = '';

    if (!nomeClienteModal.value || !docRawClienteModal.value) {
        mensagemErroModal.textContent = 'Preencha todos os campos!';
        return;
    }

    let docFormatado = '';

    if (docNumeros.length === 11) {

        if (!validarCPF(docNumeros)) {
            mensagemErroModal.textContent = 'CPF inválido!';
            return;
        }

        docFormatado = formatarCPF(docNumeros);

    } else if (docNumeros.length === 14) {

        if (!validarCNPJ(docNumeros)) {
            mensagemErroModal.textContent = 'CNPJ inválido!';
            return;
        }

        docFormatado = formatarCNPJ(docNumeros);

    } else {
        mensagemErroModal.textContent = 'Documento inválido!';
        return;
    }

    modalNovoCliente.classList.add('hidden');

    btnNovoDescarte.style.display = 'inline-block';

    uploadForm.style.display = 'flex';
    message.textContent = '';

    resumoNomeP.style.display = 'block';
    resumoNome.textContent = nomeClienteModal.value.trim().toUpperCase();

    resumoDocumentoP.style.display = 'block';
    resumoDocumento.textContent = docFormatado;

    resumoStatusP.style.display = 'block';
    resumoStatus.textContent = 'Novo';

    resumoObservacaoP.style.display = 'block';
    resumoObservacao.style.display = 'block';

    if (descartes.length > 0) {

        tabelaDescarteGeral.style.display = 'block';
        tabelaDescarte.innerHTML = '';
        
        descartes.forEach((descarte, index) => {

            const row = document.createElement("tr");
            row.className = 'extrato-item';

            const descarteCell = document.createElement("td");
            descarteCell.innerHTML = descarte;

            // célula com o ícone apagar
            const deleteCell = document.createElement("td");
            deleteCell.innerHTML = "🗑️"; // pode trocar por ícone FontAwesome
            deleteCell.style.cursor = "pointer";

            // evento para remover
            deleteCell.addEventListener("click", () => {

                row.remove();

                tabelaDescarteEnvio.splice(index, 1);

                if (tabelaDescarteEnvio.length === 0) {
                    tabelaDescarteGeral.style.display = 'none';
                }

            });

            row.appendChild(descarteCell);
            row.appendChild(deleteCell);

            tabelaDescarte.appendChild(row);
            tabelaDescarteEnvio.push(descarte);

        });

    }

    nomeClienteModal.value = '';
    docRawClienteModal.value = '';
    mensagemErroModal.textContent = '';
    contadorDescartar = 0;
    contadorTextoDescartar.textContent = `Total de Créditos a Descartar: ${contadorDescartar}`;
    descartes = [];

});

btnNovoDescarte.addEventListener('click', () => {
    addDescartarContainer.style.display = 'block';
    addDescartar.focus();
    btnNovoDescarte.style.display = 'none';
});

btnOkAddDescartar.addEventListener('click', () => {

    const descarte = addDescartar.value.trim();

    const row = document.createElement("tr");
    row.className = 'extrato-item';

    const descarteCell = document.createElement("td");
    descarteCell.innerHTML = descarte;

    // célula com o ícone apagar
    const deleteCell = document.createElement("td");
    deleteCell.innerHTML = "🗑️"; // pode trocar por ícone FontAwesome
    deleteCell.style.cursor = "pointer";

    // evento para remover
    deleteCell.addEventListener("click", () => {

        row.remove();

        tabelaDescarteEnvio.splice(tabelaDescarteEnvio.length - 1, 1);

        if (tabelaDescarteEnvio.length <= 0) {
            tabelaDescarteGeral.style.display = 'none';
        }
        
    });

    row.appendChild(descarteCell);
    row.appendChild(deleteCell);

    tabelaDescarte.appendChild(row);
    tabelaDescarteEnvio.push(descarte);

    tabelaDescarteGeral.style.display = 'block';

    addDescartarContainer.style.display = 'none';
    addDescartar.value = '';
    btnNovoDescarte.style.display = 'inline-block';

});

btnCancelarAddDescartar.addEventListener('click', () => {
    addDescartarContainer.style.display = 'none';
    addDescartar.value = '';
    btnNovoDescarte.style.display = 'inline-block';
});

fileInput.addEventListener('change', function () {

    const file = this.files[0];

    if (!file) {
        message.textContent = '';
        return;
    }

    if (file.type !== 'application/pdf') {
        message.style.color = 'red';
        message.textContent = 'Apenas arquivos PDF são permitidos.';
    } else {
        btnEnviarArquivo.style.display = 'inline-block';
    }

});

uploadForm.addEventListener('submit', async function (e) {

    e.preventDefault();

    tabelaExtratoEnvio = [];

    if (!fileInput.files.length) {
        message.style.color = 'red';
        message.textContent = 'Por favor, selecione um arquivo.';
        return;
    }

    const file = fileInput.files[0];

    if (file.type !== 'application/pdf') {
        message.style.color = 'red';
        message.textContent = 'Apenas arquivos PDF são permitidos.';
        return;
    }

    // Criação do FormData
    const formData = new FormData();
    formData.append('file', file); // nome do campo esperado no backend
    formData.append('nome', resumoNome.textContent);
    formData.append('documento', resumoDocumento.textContent);
    formData.append('descartes', JSON.stringify(tabelaDescarteEnvio));

    message.style.color = 'black';
    message.textContent = 'Enviando arquivo...';

    try {

        const response = await fetch('https://omega-ledger-mvp-backend.onrender.com/api/upload', {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            resumoStatus.textContent = 'Erro Na Análise do Arquivo';
            message.style.color = 'red';
            message.textContent = `Erro no envio: ${response.status}`;
            throw new Error(`Erro no envio: ${response.status}`);
        }

        const result = await response.json();

        const dataFormatada = new Date().toLocaleString('pt-BR', {
            dateStyle: 'short',
            timeStyle: 'short'
        });

        resumoData.textContent = dataFormatada;
        resumoDataP.style.display = 'block';

        resumoBanco.textContent = obterNomeBanco(result.banco);
        resumoBancoP.style.display = 'block';

        resumoRenda.textContent = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(result.dados.total);
        resumoRendaP.style.display = 'block';
        
        resumoStatus.textContent = 'Análise Efetuada';

        tabelaExtrato.innerHTML = '';

        result.dados.registros.forEach(dado => {

            const row = document.createElement("tr");
            row.className = 'extrato-item';

            const dataCell = document.createElement("td");
            dataCell.innerHTML = dado.data;

            const descricaoCell = document.createElement("td");
            descricaoCell.innerHTML = dado.descricao;

            const valorCell = document.createElement("td");
            valorCell.textContent = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(dado.valor);

            tabelaExtratoEnvio.push({
                data: dataCell.textContent,
                descricao: descricaoCell.textContent,
                valor: valorCell.textContent
            });

            row.appendChild(dataCell);
            row.appendChild(descricaoCell);
            row.appendChild(valorCell);

            tabelaExtrato.appendChild(row);

            btnSalvarCliente.style.display = 'inline-block';

        });

        message.style.color = 'green';
        message.textContent = `${result.message || 'Arquivo recebido'}`;

    } catch (error) {
        message.style.color = 'red';
        message.textContent = `Falha no envio: ${error.message}`;
    }

});

btnSalvarCliente.addEventListener('click', async () => {

    resumoStatus.textContent = 'Análise Salva';

    const payload = {
        nome: resumoNome.textContent,
        documento: resumoDocumento.textContent,
        ultimaAnalise: resumoData.textContent,
        banco: resumoBanco.textContent,
        renda: resumoRenda.textContent,
        status: resumoStatus.textContent,
        observacao: resumoObservacao.value,
        descartes: tabelaDescarteEnvio,
        extrato: tabelaExtratoEnvio,
        operador: usuario.userId
    };

    try {

        const response = await fetch('https://omega-ledger-mvp-backend.onrender.com/api/informal', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            resumoStatus.textContent = 'Erro ao Salvar';
            message.style.color = 'red';
            message.textContent = `Erro ao salvar: ${response.status}`;
            throw new Error(`Erro ao salvar: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {

            btnNovaAnaliseCliente.style.display = 'inline-block';
            uploadForm.reset();
            btnEnviarArquivo.style.display = 'none';

            message.style.color = 'green';
            message.textContent = 'Dados salvos com sucesso!';

            btnSalvarCliente.style.display = 'none';

            btnNovoDescarte.style.display = 'none';

            fetchClientes();

            setTimeout(() => {
                message.textContent = '';
            }, 10000);

        } else {
            resumoStatus.textContent = 'Erro ao Salvar';
            message.style.color = 'red';
            message.textContent = 'Erro ao Salvar Análise!';
        }

    } catch (error) {
        console.error(`\n(informalController.js): ${new Date()}: ❌ Erro ao criar Informal:`, error.message);
        message.style.color = 'red';
        message.textContent = error.message;
    }

});

btnNovaAnaliseCliente.addEventListener('click', () => {

    btnNovaAnaliseCliente.style.display = 'none';

    uploadForm.reset();
    btnEnviarArquivo.style.display = 'none';

    resumoStatus.textContent = 'Novo';
    resumoObservacao.value = '';

    resumoDataP.style.display = 'none';
    resumoData.textContent = '';

    resumoBancoP.style.display = 'none';
    resumoBanco.textContent = '';

    resumoRendaP.style.display = 'none';
    resumoRenda.textContent = '';

    uploadForm.style.display = 'flex';

    btnNovoDescarte.style.display = 'inline-block';

});