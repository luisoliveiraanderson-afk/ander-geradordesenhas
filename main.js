document.addEventListener('DOMContentLoaded', () => {
    const campoSenha = document.getElementById('campo-senha');
    const btnCopiar = document.getElementById('copiar');
    const btnDiminuir = document.getElementById('diminuir');
    const btnAumentar = document.getElementById('aumentar');
    const txtTamanho = document.getElementById('tamanho');
    const btnGerar = document.getElementById('gerar');
    
    const chkMaiusculo = document.getElementById('maiusculo');
    const chkMinusculo = document.getElementById('minusculo');
    const chkNumero = document.getElementById('numero');
    const chkSimbolo = document.getElementById('simbolo');
    const barraForca = document.getElementById('forca-barra');

    let tamanhoSenha = 16;

    // Controle do tamanho da senha
    btnAumentar.addEventListener('click', () => {
        if (tamanhoSenha < 32) {
            tamanhoSenha++;
            txtTamanho.textContent = tamanhoSenha;
        }
    });

    btnDiminuir.addEventListener('click', () => {
        if (tamanhoSenha > 6) {
            tamanhoSenha--;
            txtTamanho.textContent = tamanhoSenha;
        }
    });

    // Lógica de geração de senha
    const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";
    const simbolos = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    function gerarSenha() {
        let caracteresPermitidos = "";
        if (chkMaiusculo.checked) caracteresPermitidos += letrasMaiusculas;
        if (chkMinusculo.checked) caracteresPermitidos += letrasMinusculas;
        if (chkNumero.checked) caracteresPermitidos += numeros;
        if (chkSimbolo.checked) caracteresPermitidos += simbolos;

        if (caracteresPermitidos === "") {
            campoSenha.value = "Selecione uma opção!";
            atualizarBarraForca(0);
            return;
        }

        let senhaGerada = "";
        for (let i = 0; i < tamanhoSenha; i++) {
            const indexAleatorio = Math.floor(Math.random() * caracteresPermitidos.length);
            senhaGerada += caracteresPermitidos[indexAleatorio];
        }

        campoSenha.value = senhaGerada;
        calcularForca();
    }

    // Calcular a força da senha (Estilo Minecraft)
    function calcularForca() {
        let pontos = 0;
        if (chkMaiusculo.checked) pontos++;
        if (chkMinusculo.checked) pontos++;
        if (chkNumero.checked) pontos++;
        if (chkSimbolo.checked) pontos++;
        
        if (tamanhoSenha > 12) pontos++;

        atualizarBarraForca(pontos);
    }

    function atualizarBarraForca(pontos) {
        barraForca.className = "forca"; // Reseta classes
        if (pontos <= 2) {
            barraForca.classList.add('fraca'); // Vermelho (Madeira)
            barraForca.style.width = "33%";
        } else if (pontos <= 4) {
            barraForca.classList.add('media'); // Amarelo (Ferro)
            barraForca.style.width = "66%";
        } else {
            barraForca.classList.add('forte'); // Verde (Diamante)
            barraForca.style.width = "100%";
        }
    }

    // Copiar para a área de transferência
    btnCopiar.addEventListener('click', () => {
        if (campoSenha.value && campoSenha.value !== "Selecione uma opção!") {
            navigator.clipboard.writeText(campoSenha.value);
            alert("Senha copiada com sucesso! ⚔️");
        }
    });

    btnGerar.addEventListener('click', gerarSenha);
    
    // Gerar uma senha inicial ao carregar a página
    gerarSenha();
});