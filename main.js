// Dom Elements
const campoSenha = document.getElementById('campo-senha');
const btnCopiar = document.getElementById('copiar');
const btnGerar = document.getElementById('gerar');
const txtTamanho = document.getElementById('tamanho');
const btnDiminuir = document.getElementById('diminuir');
const btnAumentar = document.getElementById('aumentar');

const checkboxes = {
    maiusculo: document.getElementById('maiusculo'),
    minusculo: document.getElementById('minusculo'),
    numero: document.getElementById('numero'),
    simbolo: document.getElementById('simbolo')
};

const barraForca = document.getElementById('forca-barra');
const txtForca = document.getElementById('forca-texto');

// Estado da Aplicação
let config = {
    tamanho: 16,
    min: 6,
    max: 30
};

const dicionario = {
    maiusculo: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    minusculo: 'abcdefghijklmnopqrstuvwxyz',
    numero: '0123456789',
    simbolo: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// Listeners dos Controles
btnAumentar.addEventListener('click', () => alterarTamanho(1));
btnDiminuir.addEventListener('click', () => alterarTamanho(-1));
btnGerar.addEventListener('click', geradorCore);
btnCopiar.addEventListener('click', copiarParaTransferencia);

// Vincula atualização em tempo real ao clicar nos filtros
Object.values(checkboxes).forEach(box => {
    box.addEventListener('change', geradorCore);
});

function alterarTamanho(valor) {
    const novoTamanho = config.tamanho + valor;
    if (novoTamanho >= config.min && novoTamanho <= config.max) {
        config.tamanho = novoTamanho;
        txtTamanho.innerText = config.tamanho;
        geradorCore();
    }
}

// Mecanismo principal de geração
function geradorCore() {
    let poolCaracteres = '';
    
    if (checkboxes.maiusculo.checked) poolCaracteres += dicionario.maiusculo;
    if (checkboxes.minusculo.checked) poolCaracteres += dicionario.minusculo;
    if (checkboxes.numero.checked) poolCaracteres += dicionario.numero;
    if (checkboxes.simbolo.checked) poolCaracteres += dicionario.simbolo;

    if (!poolCaracteres) {
        campoSenha.value = '';
        gerenciarBarraForca(0);
        return;
    }

    let resultado = '';
    for (let i = 0; i < config.tamanho; i++) {
        const indexRand = Math.floor(Math.random() * poolCaracteres.length);
        resultado += poolCaracteres[indexRand];
    }

    campoSenha.value = resultado;
    avaliarSeguranca();
}

// Analisador de Complexidade
function avaliarSeguranca() {
    let ativos = Object.values(checkboxes).filter(cb => cb.checked).length;
    let score = (config.tamanho * 2.5) + (ativos * 12);
    gerenciarBarraForca(score);
}

function gerenciarBarraForca(score) {
    if (score === 0) {
        definirStatus('0%', '#aaa', 'Nula');
    } else if (score < 35) {
        definirStatus('30%', '#ff5555', 'Fraca (Madeira)');
    } else if (score < 60) {
        definirStatus('65%', '#ffaa00', 'Média (Ferro)');
    } else {
        definirStatus('100%', '#55ff55', 'Forte (Diamante!)');
    }
}

function definirStatus(width, color, text) {
    barraForca.style.width = width;
    barraForca.style.background = color;
    txtForca.innerText = text;
    txtForca.style.color = color;
}

// Recurso de Cópia Organizado
function copiarParaTransferencia() {
    if (!campoSenha.value) return;
    
    navigator.clipboard.writeText(campoSenha.value).then(() => {
        const labelOriginal = btnCopiar.innerText;
        btnCopiar.innerText = '✔️ Salvo!';
        btnCopiar.style.color = '#55ff55';
        
        setTimeout(() => {
            btnCopiar.innerText = labelOriginal;
            btnCopiar.style.color = '#ffffff';
        }, 1200);
    });
}

// Inicialização automática ao entrar
geradorCore();