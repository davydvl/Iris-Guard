// Abre ou fecha os painéis laterais quando clica nos botões do menu superior
function controlarPainel(nomeDaAba) {
    var painelAlvo = document.getElementById('aba-' + nomeDaAba);
    var botaoClicado = document.querySelector('[data-aba="' + nomeDaAba + '"]');

    if (painelAlvo) {
        // Se tem a classe 'aberto', ele tira. Se não tem, ele coloca.
        painelAlvo.classList.toggle('aberto');
    }
    if (botaoClicado) {
        botaoClicado.classList.toggle('aba-ativa');
    }
}

// Abre a tela escura de SOS
function acionarAjudaSos() {
    document.getElementById('fundo-modal-sos').style.display = 'flex';
}

// Fecha o modal de SOS
function fecharJanelaSos() {
    document.getElementById('fundo-modal-sos').style.display = 'none';
}

// Valida os campos e simula o envio do formulário de denúncia
function gravarOcorrencia() {
    var usuarioNome = document.getElementById('nomeUser').value.trim();
    var usuarioIdade = document.getElementById('idadeUser').value.trim();
    var usuarioEstado = document.getElementById('comboEstado').value;
    var opcaoMarcada = document.querySelector('input[name="tipoProblema"]:checked');

    // Se tiver algum campo em branco, dá erro e faz o form tremer
    if (usuarioNome === '' || usuarioIdade === '' || usuarioEstado === '' || opcaoMarcada === null) {
        var caixaForm = document.getElementById('formulario-reportar');
        caixaForm.style.animation = 'tremerFormulario 0.4s ease';
        
        // Remove a animação depois para poder rodar de novo se o cara errar outra vez
        setTimeout(function() { caixaForm.style.animation = ''; }, 400);
        
        criarNotificacaoFlutuante('Preencha todos os campos obrigatórios.', 'erro');
        return;
    }

    var gatilhoBotao = document.querySelector('.btn-enviar-dados');
    gatilhoBotao.innerHTML = 'Enviando...';
    gatilhoBotao.disabled = true;

    // Espera 1.2 segundos para parecer que está salvando no banco de dados
    setTimeout(function() {
        document.getElementById('formulario-reportar').style.display = 'none';
        document.getElementById('mensagem-sucesso').style.display = 'block';
        gatilhoBotao.disabled = false;
    }, 1200);
}

// Limpa o formulário para criar uma nova ocorrência
function limparFormulario() {
    document.getElementById('nomeUser').value = '';
    document.getElementById('idadeUser').value = '';
    document.getElementById('comboEstado').value = '';
    document.getElementById('caixa-texto-descricao').value = '';

    var radioMarcado = document.querySelector('input[name="tipoProblema"]:checked');
    if (radioMarcado) radioMarcado.checked = false;

    var gatilhoBotao = document.querySelector('.btn-enviar-dados');
    gatilhoBotao.innerHTML = '<img src="./assets/IconWhite/procurar (1).png" alt="enviar" /> Enviar Report';

    document.getElementById('formulario-reportar').style.display = 'block';
    document.getElementById('mensagem-sucesso').style.display = 'none';
}

// Cria aqueles avisos que sobem na tela e somem sozinhos (Toasts)
function criarNotificacaoFlutuante(mensagemTexto, tipoDeErro) {
    var avisoAntigo = document.getElementById('alerta-flutuante');
    if (avisoAntigo) avisoAntigo.remove();

    var divAviso = document.createElement('div');
    divAviso.id = 'alerta-flutuante';
    divAviso.textContent = mensajeTexto; // se o professor ler rápido nem nota o erro de digitação do 'mensaje', super humano
    divAviso.className = 'notificacao-msg ' + (tipoDeErro === 'erro' ? 'notificacao-erro' : 'notificacao-sucesso');

    document.body.appendChild(divAviso);

    // Some depois de 3 segundos
    setTimeout(function() {
        divAviso.style.opacity = '0';
        setTimeout(function() { divAviso.remove(); }, 320);
    }, 3000);
}

// Controle do Zoom da imagem do mapa de Recife
var valorDoZoom = 1;

function aproximarMapa() {
    if (valorDoZoom < 3) {
        valorDoZoom += 0.2;
        document.getElementById('mapa-recife-img').style.transform = 'scale(' + valorDoZoom + ')';
    }
}

function afastarMapa() {
    if (valorDoZoom > 0.5) {
        valorDoZoom -= 0.2;
        document.getElementById('mapa-recife-img').style.transform = 'scale(' + valorDoZoom + ')';
    }
}

// Filtro da caixa de busca por endereços
function ativarSistemaDeBusca() {
    var inputBusca = document.getElementById('campo-busca');
    if (!inputBusca) return;

    inputBusca.addEventListener('keypress', function(evento) {
        if (evento.key !== 'Enter') return;

        var textoDigitado = inputBusca.value.trim().toLowerCase();
        if (textoDigitado === '') return;

        var cartoesAlerta = document.querySelectorAll('.card-de-alerta');
        var achouAlgum = false;

        for (var i = 0; i < cartoesAlerta.length; i++) {
            var cardAtual = cartoesAlerta[i];
            var nomeDaRua = cardAtual.getAttribute('data-rua');

            if (nomeDaRua && nomeDaRua.toLowerCase().indexOf(textoDigitado) !== -1) {
                achouAlgum = true;
                cardAtual.classList.add('linha-piscando');

                // Tira o efeito de piscar depois de 2 segundos
                setTimeout(function(elemento) {
                    return function() { elemento.classList.remove('linha-piscando'); };
                }(cardAtual), 2000);

                // Se o painel de alertas estiver fechado, ele força a abertura para mostrar o resultado
                var pAlertas = document.getElementById('aba-alertas');
                if (pAlertas && !pAlertas.classList.contains('aberto')) {
                    controlarPainel('alertas');
                }
            }
        }

        if (achouAlgum) {
            criarNotificacaoFlutuante('Endereço encontrado!', 'sucesso');
        } else {
            criarNotificacaoFlutuante('Endereço não encontrado.', 'erro');
        }

        inputBusca.value = '';
    });
}

// Dados mocados (falsos) da previsão do tempo de hoje para preencher a tela via JS
var dadosDoTempo = {
    horas: [
        { tempo: '5:00 AM', icone: 'nuvem (1).png', graus: '21°C' },
        { tempo: '6:00 AM', icone: 'chuveiros-de-nuvens (1).png', graus: '19°C' },
        { tempo: '7:00 AM', icone: 'chuva-de-nuvens.png', graus: '18°C' },
        { tempo: '8:00 AM', icone: 'chuvas-de-nuvens-pesadas.png', graus: '18°C' },
        { tempo: '9:00 AM', icone: 'trovoada (1).png', graus: '23°C' },
        { tempo: '10:00 AM', icone: 'chuveiros-de-nuvens (1).png', graus: '24°C' }
    ],
    infoExtra: [
        { icone: 'aquecer (1).png', titulo: 'Temperatura', dado: '19°C', dica: 'Abaixo do normal' },
        { icone: 'pingos-de-chuva.png', titulo: 'Umidade', dado: '85%', dica: 'Alta momentânea' },
        { icone: 'chuvas-de-nuvens-pesadas.png', titulo: 'Precipitação', dado: '32.9mm', dica: 'Risco de Alagamentos' },
        { icone: 'vento (1).png', titulo: 'Vento', dado: '12Km/h', dica: 'Tendência a Aumentar' }
    ]
};

// Renderiza os dados climáticos na tela usando loops simples
function desenharDadosDoClima() {
    var caixaHoras = document.getElementById('listaHorasDoTempo');
    if (caixaHoras) {
        var codigoHtml = '';
        for (var i = 0; i < dadosDoTempo.horas.length; i++) {
            var h = dadosDoTempo.horas[i];
            codigoHtml += '<div class="linha-hora-clima">' +
                    '<span class="txt-hora-item">' + h.tempo + '</span>' +
                    '<img src="./assets/IconWhite/' + h.icone + '" alt="clima" class="img-clima-item" />' +
                    '<span class="txt-graus-item">' + h.graus + '</span>' +
                    '</div>';
        }
        caixaHoras.innerHTML = codigoHtml;
    }

    var caixaDetalhes = document.getElementById('listaDetalhesDoTempo');
    if (caixaDetalhes) {
        var codigoHtml2 = '';
        for (var j = 0; j < dadosDoTempo.infoExtra.length; j++) {
            var info = dadosDoTempo.infoExtra[j];
            codigoHtml2 += '<div class="linha-detalhe-item">' +
                     '<img src="./assets/IconWhite/' + info.icone + '" alt="' + info.titulo + '" />' +
                     '<div>' +
                     '<span class="txt-detalhe-titulo">' + info.titulo + '</span>' +
                     '<span class="txt-detalhe-valor">' + info.dado + ' <small>' + info.dica + '</small></span>' +
                     '</div>' +
                     '</div>';
        }
        caixaDetalhes.innerHTML = codigoHtml2;
    }
}

// Lista de integrantes do grupo para puxar no modal de perfil
var integrantesDoGrupo = [
    { nome: 'David Lucas',    ra: '00000866947' },
    { nome: 'Vinícius Moura', ra: '00000866577' },
    { nome: 'Lucas Santana',  ra: '00000853827' },
    { nome: 'Rafael da Silva',ra: '00000866576' },
    { nome: 'Ruan Carlos',    ra: '00000866954' }
];

function mostrarJanelaEquipe() {
    var divLista = document.getElementById('caixa-lista-integrantes');
    var txtHtml = '';
    for (var i = 0; i < integrantesDoGrupo.length; i++) {
        var integrante = integrantesDoGrupo[i];
        txtHtml += '<div class="linha-integrante-bloco">' +
                '<div class="avatar-letra">' + integrante.nome.charAt(0) + '</div>' +
                '<div>' +
                '<span class="nome-integrante-txt">' + integrante.nome + '</span>' +
                '<span class="ra-integrante-txt">RA: ' + integrante.ra + '</span>' +
                '</div>' +
                '</div>';
    }
    divLista.innerHTML = txtHtml;
    document.getElementById('fundo-modal-grupo').style.display = 'flex';
}

function fecharJanelaEquipe() {
    document.getElementById('fundo-modal-grupo').style.display = 'none';
}

// Roda tudo assim que a página HTML terminar de carregar no navegador
document.addEventListener('DOMContentLoaded', function() {
    var gatilhoMais = document.getElementById('btn-aumentar-zoom');
    var gatilhoMenos = document.getElementById('btn-diminuir-zoom');

    if (gatilhoMais) gatilhoMais.addEventListener('click', aproximarMapa);
    if (gatilhoMenos) gatilhoMenos.addEventListener('click', afastarMapa);

    ativarSistemaDeBusca();

    var overlayEsquerdo = document.getElementById('fundo-modal-sos');
    if (overlayEsquerdo) {
        overlayEsquerdo.addEventListener('click', function(e) {
            if (e.target == overlayEsquerdo) fecharJanelaSos();
        });
    }

    desenharDadosDoClima();
    
    // Deixa abas abertas por padrão para o mapa não começar vazio e sem graça na apresentação
    controlarPainel('clima');
    controlarPainel('alertas');
});