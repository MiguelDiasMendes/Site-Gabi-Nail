/* =====================================================
   VARIÁVEIS DO SITE
   ===================================================== */

// Guarda temporariamente os horários ocupados.
let horariosOcupados = [];


/* =====================================================
   QUANDO O SITE TERMINAR DE CARREGAR
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Cria os serviços na tela.
    mostrarServicos();

    // Cria as opções de serviço do formulário.
    preencherServicos();

    // Cria a galeria.
    mostrarGaleria();

    // Configura a data mínima.
    configurarDataMinima();

    // Faz as animações aparecerem ao rolar.
    ativarAnimacoes();

    // Quando o usuário escolhe uma data,
    // carregamos os horários daquela data.
    document.getElementById("date").addEventListener("change", function () {
        carregarHorarios(this.value);
    });

    // Quando o formulário for enviado.
    document.getElementById("booking-form").addEventListener("submit", enviarAgendamento);

    // Carrega os horários já registrados na planilha.
    carregarAgendamentosDaPlanilha();
});


/* =====================================================
   MOSTRAR SERVIÇOS
   ===================================================== */

function mostrarServicos() {

    // Pega a div onde os cards serão colocados.
    const container = document.getElementById("services-container");

    // Limpa a área.
    container.innerHTML = "";

    // Percorre todos os serviços.
    SERVICOS.forEach(function (servico, index) {

        // Cria o card.
        const card = document.createElement("article");

        card.className = "service-card reveal-right";

        // Coloca as informações do serviço.
        card.innerHTML = `
            <span class="service-number">0${index + 1}</span>

            <h3>${servico.nome}</h3>

            <p>${servico.descricao}</p>

            <span class="service-price">${servico.preco}</span>
        `;

        // Coloca o card dentro da tela.
        container.appendChild(card);
    });
}


/* =====================================================
   PREENCHER SERVIÇOS DO SELECT
   ===================================================== */

function preencherServicos() {

    const select = document.getElementById("service");

    SERVICOS.forEach(function (servico) {

        const option = document.createElement("option");

        option.value = servico.nome;
        option.textContent = servico.nome;

        select.appendChild(option);
    });
}


/* =====================================================
   MOSTRAR GALERIA
   ===================================================== */

function mostrarGaleria() {

    const container = document.getElementById("gallery-container");

    GALERIA.forEach(function (item) {

        const card = document.createElement("article");

        card.className = "gallery-card reveal-right";

        card.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <h3>${item.nome}</h3>
        `;

        container.appendChild(card);
    });
}


/* =====================================================
   CONFIGURAR DATA MÍNIMA
   ===================================================== */

function configurarDataMinima() {

    // Pega a data atual.
    const hoje = new Date();

    // Converte para o formato usado pelo input date.
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    const dataFormatada = `${ano}-${mes}-${dia}`;

    // Impede escolher uma data que já passou.
    document.getElementById("date").min = dataFormatada;
}


/* =====================================================
   CRIAR HORÁRIOS DE 2 EM 2 HORAS
   ===================================================== */

function criarHorarios() {

    const horarios = [];

    // Começa no horário definido no arquivo dados.js.
    for (
        let hora = CONFIG.horarioInicial;
        hora <= CONFIG.horarioFinal;
        hora += 2
    ) {

        // Transforma 8 em "08:00".
        const horaFormatada = String(hora).padStart(2, "0") + ":00";

        horarios.push(horaFormatada);
    }

    return horarios;
}


/* =====================================================
   CARREGAR HORÁRIOS DA DATA
   ===================================================== */

function carregarHorarios(dataEscolhida) {

    const select = document.getElementById("time");

    // Limpa os horários anteriores.
    select.innerHTML = "";

    if (!dataEscolhida) {

        select.innerHTML = `
            <option value="">Selecione uma data primeiro</option>
        `;

        return;
    }

    // Cria todos os horários possíveis.
    const horarios = criarHorarios();

    // Verifica cada horário.
    horarios.forEach(function (horario) {

        const option = document.createElement("option");

        option.value = horario;
        option.textContent = horario;

        // Cria uma chave para comparar com a planilha.
        const chave = dataEscolhida + "|" + horario;

        // Se já estiver ocupado, desabilita.
        if (horariosOcupados.includes(chave)) {

            option.disabled = true;
            option.textContent = horario + " — ocupado";
        }

        select.appendChild(option);
    });

    // Se todos estiverem ocupados, mostra aviso.
    const disponiveis = horarios.filter(function (horario) {

        return !horariosOcupados.includes(dataEscolhida + "|" + horario);

    });

    if (disponiveis.length === 0) {

        select.innerHTML = `
            <option value="">Não há horários disponíveis nesta data</option>
        `;
    }
}


/* =====================================================
   BUSCAR AGENDAMENTOS NA PLANILHA
   ===================================================== */

function carregarAgendamentosDaPlanilha() {

    // Se a URL ainda não foi configurada, não tenta conectar.
    if (
        !CONFIG.planilhaURL ||
        CONFIG.planilhaURL.includes("COLE_AQUI")
    ) {
        return;
    }

    // Usa JSONP para conseguir ler a resposta do Google Apps Script
    // sem precisar configurar um servidor próprio.
    const callbackName = "receberAgendamentos";

    window[callbackName] = function (dados) {

        if (dados && dados.agendamentos) {

            horariosOcupados = dados.agendamentos.map(function (item) {

                return item.data + "|" + item.hora;

            });
        }

        // Se o usuário já escolheu uma data, atualiza a lista.
        const data = document.getElementById("date").value;

        if (data) {
            carregarHorarios(data);
        }

        // Remove a função depois de usar.
        delete window[callbackName];
    };

    // Cria uma tag script temporária.
    const script = document.createElement("script");

    script.src =
        CONFIG.planilhaURL +
        "?acao=lista&callback=" +
        callbackName;

    document.body.appendChild(script);
}


/* =====================================================
   ENVIAR AGENDAMENTO
   ===================================================== */

function enviarAgendamento(event) {

    // Impede o formulário de recarregar a página.
    event.preventDefault();

    // Pega os valores preenchidos.
    const nome = document.getElementById("client-name").value.trim();
    const telefone = document.getElementById("client-phone").value.trim();
    const servico = document.getElementById("service").value;
    const data = document.getElementById("date").value;
    const hora = document.getElementById("time").value;
    const observacao = document.getElementById("observation").value.trim();

    const mensagem = document.getElementById("booking-message");

    // Confere se os dados básicos foram preenchidos.
    if (!nome || !telefone || !servico || !data || !hora) {

        mensagem.textContent = "Preencha todos os campos obrigatórios.";
        return;
    }

    // Confere novamente se o horário não foi ocupado.
    const chave = data + "|" + hora;

    if (horariosOcupados.includes(chave)) {

        mensagem.textContent =
            "Esse horário acabou de ser ocupado. Escolha outro.";

        carregarHorarios(data);
        return;
    }

    // Mostra uma mensagem enquanto registra.
    mensagem.textContent = "Registrando seu agendamento...";

    /*
       Aqui criamos um formulário invisível.

       Isso é usado para enviar os dados para o Google Apps Script
       sem precisar sair da página e sem problemas de CORS.
    */

    const iframe = document.createElement("iframe");

    iframe.name = "iframeAgendamento";
    iframe.style.display = "none";

    document.body.appendChild(iframe);

    const form = document.createElement("form");

    form.method = "POST";
    form.action = CONFIG.planilhaURL;
    form.target = "iframeAgendamento";
    form.style.display = "none";

    // Adiciona os dados.
    adicionarCampo(form, "acao", "agendar");
    adicionarCampo(form, "nome", nome);
    adicionarCampo(form, "telefone", telefone);
    adicionarCampo(form, "servico", servico);
    adicionarCampo(form, "data", data);
    adicionarCampo(form, "hora", hora);
    adicionarCampo(form, "observacao", observacao);

    document.body.appendChild(form);

    // Envia para a planilha.
    form.submit();

    /*
       Marca o horário como ocupado imediatamente no navegador.
       O Google Apps Script também confere a disponibilidade
       antes de salvar.
    */

    horariosOcupados.push(chave);

    // Monta a mensagem do WhatsApp.
    const mensagemWhatsApp =
        `Olá, Gabriela! Gostaria de agendar um horário.%0A%0A` +
        `Nome: ${nome}%0A` +
        `Serviço: ${servico}%0A` +
        `Data: ${formatarData(data)}%0A` +
        `Horário: ${hora}%0A` +
        `WhatsApp: ${telefone}%0A` +
        `Observação: ${observacao || "Nenhuma"}`;

    // Abre o WhatsApp com a mensagem pronta.
    const linkWhatsApp =
        `https://wa.me/${CONFIG.whatsapp}?text=${mensagemWhatsApp}`;

    window.open(linkWhatsApp, "_blank");

    // Mostra confirmação.
    mensagem.textContent =
        "Agendamento enviado! Confira o WhatsApp para finalizar o contato.";

    // Limpa o formulário.
    document.getElementById("booking-form").reset();

    // Limpa o select de horários.
    document.getElementById("time").innerHTML =
        `<option value="">Selecione a data primeiro</option>`;
}


/* =====================================================
   CRIAR CAMPOS DO FORMULÁRIO INVISÍVEL
   ===================================================== */

function adicionarCampo(formulario, nome, valor) {

    const campo = document.createElement("input");

    campo.type = "hidden";
    campo.name = nome;
    campo.value = valor;

    formulario.appendChild(campo);
}


/* =====================================================
   FORMATAR DATA
   ===================================================== */

function formatarData(data) {

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}


/* =====================================================
   ANIMAÇÕES AO ROLAR A PÁGINA
   ===================================================== */

function ativarAnimacoes() {

    // Cria um observador que percebe quando o elemento aparece.
    const observador = new IntersectionObserver(

        function (elementos) {

            elementos.forEach(function (elemento) {

                if (elemento.isIntersecting) {

                    elemento.target.classList.add("show");

                    // Depois que apareceu, não precisa observar novamente.
                    observador.unobserve(elemento.target);
                }
            });

        },

        {
            threshold: 0.15
        }
    );

    // Procura todos os elementos com animação.
    document.querySelectorAll(".reveal, .reveal-right").forEach(function (elemento) {

        observador.observe(elemento);
    });
}
