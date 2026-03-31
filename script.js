// === 1. TEMA (Toggle de Classe) ===
const btnTheme = document.querySelector('#btn-theme-toggle');
btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

// === 2. TRAVERSING (Navegação na Árvore) ===
function explorarParentesco() {
    const alvo = document.querySelector('#filho-foco');
    console.log("Elemento Alvo:", alvo.textContent);
    console.log("Pai:", alvo.parentElement); // Sobe 1 nível
    console.log("Irmão Anterior:", alvo.previousElementSibling.textContent);
    console.log("Próximo Irmão:", alvo.nextElementSibling.textContent);
}

// === 3. SELEÇÃO EM MASSA (NodeList vs forEach) ===
const btnEstiloMassa = document.querySelector('#btn-estilo-massa');
const btnResetar = document.querySelector('#btn-reset'); // Seleção exata pelo ID
const itensTeste = document.querySelectorAll('.item-teste');
// 1. Ação de Destacar
btnEstiloMassa.addEventListener('click', () => {
    itensTeste.forEach(item => {
        item.classList.add('highlight');
    });
});

// 2. Ação de Resetar (CORRIGIDA)
btnResetar.addEventListener('click', () => {
    itensTeste.forEach(item => {
        // Remove a classe CSS
        item.classList.remove('highlight');
        // Remove estilos diretos (inline) caso tenham sido adicionados por engano
        item.style.backgroundColor = "";
        item.style.color = "";
        item.style.transform = "";
    });
    // Opcional: Limpa também o campo de input e a lista de logs
    const listaLogs = document.querySelector('#lista-logs');
    if (listaLogs) listaLogs.innerHTML = "";

    console.log("Sistema resetado com sucesso!");
});

// === 4. CRIAÇÃO DINÂMICA E DELEGAÇÃO ===
const inputLog = document.querySelector('#input-log');
const btnAddLog = document.querySelector('#btn-add-log');
const listaLogs = document.querySelector('#lista-logs');
const titulo = document.querySelector('h1');
let contadorLogs = 0;
const displayContador = document.createElement('p');
document.body.appendChild(displayContador)

// 1. AÇÃO DE CRIAR (O Método Lego)
btnAddLog.addEventListener('click', () => {
    const texto = inputLog.value;
    if (!texto) return; // Validação simples
    const li = document.createElement('li');
    li.className = 'log-entry'; // Classe definida no CSS
    li.innerHTML = `
<span>${texto}</span>
<button class="btn-delete">❌</button>
`;
    listaLogs.prepend(li); // Adiciona no início da lista
    inputLog.value = ''; // Limpa o campo
});

// 2. AÇÃO DE DELEGAR (O Segurança do Prédio)
// O ouvinte fica na LISTA (Pai), não nos botões (Filhos)
listaLogs.addEventListener('click', (event) => {
    // Verificamos se o que foi clicado contém a classe do botão de delete
    if (event.target.classList.contains('btn-delete')) {
        const itemParaRemover = event.target.parentElement; // Pega o <li> pai do botão
        itemParaRemover.remove(); // Remove o log da árvore DOM
        console.log("Log removido via delegação!");
    }
});

titulo.addEventListener('mouseenter', () => {
    titulo.addEventListener('mouseenter', () => {
        titulo.textContent = "Pietro Dipiassa"
    });
});

inputLog.addEventListener('click', () => {
    if (inputLog.value === "") {
        inputLog.style.border = "2px solid red";
    }
});

inputLog2.addEventListener('click', () => {
    inputLog.style.border = ""; // Restoura a borda padrão
});

btnAddLog.addEventListener('click', () => {
    contadorLogs++;
    displayContador.textContent = `Total de Logs Criados: ${contadorLogs}`;
});