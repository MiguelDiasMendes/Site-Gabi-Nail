/*
=========================================================
GOOGLE APPS SCRIPT
Gabriela Gaspar Nail Design

Esse código conecta o site a uma planilha do Google.

COMO USAR:
1. Crie uma planilha no Google Sheets.
2. Na primeira linha, coloque:
   Data | Hora | Nome | WhatsApp | Serviço | Observação | Data do registro
3. Vá em Extensões > Apps Script.
4. Apague o código que aparecer.
5. Cole este código.
6. Clique em Implantar > Nova implantação.
7. Tipo: Aplicativo da Web.
8. Executar como: Eu.
9. Quem tem acesso: Qualquer pessoa.
10. Clique em Implantar.
11. Copie a URL gerada.
12. Cole a URL no arquivo dados.js.

IMPORTANTE:
A planilha será usada para controlar os horários.
O sistema também usa um bloqueio para evitar que duas pessoas
reservem o mesmo horário exatamente ao mesmo tempo.
=========================================================
*/


// ======================================================
// CONFIGURAÇÃO DA PLANILHA
// ======================================================

// Nome da aba da planilha.
const NOME_DA_ABA = "Agendamentos";


// ======================================================
// QUANDO O SITE PEDIR OS AGENDAMENTOS
// ======================================================

function doGet(e) {

    // Verifica se a ação solicitada é "lista".
    if (e.parameter.acao === "lista") {

        // Busca os horários ocupados.
        const dados = buscarAgendamentos();

        // Nome da função JavaScript enviada pelo site.
        const callback = e.parameter.callback || "callback";

        // Retorna os dados em formato JSONP.
        return ContentService
            .createTextOutput(
                callback + "(" + JSON.stringify(dados) + ")"
            )
            .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }

    // Resposta simples se abrir a URL diretamente.
    return ContentService
        .createTextOutput("Gabriela Gaspar Nail Design - API funcionando.");
}


// ======================================================
// QUANDO O SITE ENVIAR UM NOVO AGENDAMENTO
// ======================================================

function doPost(e) {

    // Verifica se o formulário realmente foi recebido.
    if (!e || !e.parameter) {

        return ContentService
            .createTextOutput("Dados não recebidos.");
    }

    // Se a ação for agendamento.
    if (e.parameter.acao === "agendar") {

        const resultado = salvarAgendamento(e.parameter);

        return ContentService
            .createTextOutput(JSON.stringify(resultado))
            .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
        .createTextOutput("Ação não reconhecida.");
}


// ======================================================
// SALVAR AGENDAMENTO
// ======================================================

function salvarAgendamento(dados) {

    // Cria um bloqueio.
    // Isso evita dois clientes salvarem o mesmo horário
    // exatamente no mesmo instante.
    const bloqueio = LockService.getScriptLock();

    try {

        // Espera no máximo 10 segundos pelo bloqueio.
        bloqueio.waitLock(10000);

        // Pega a planilha.
        const aba = obterAba();

        // Busca os agendamentos atuais.
        const agendamentos = buscarAgendamentos();

        // Cria a chave do horário.
        const chave =
            dados.data + "|" + dados.hora;

        // Verifica se o horário já está ocupado.
        const horarioJaExiste =
            agendamentos.agendamentos.some(function (item) {

                return item.data + "|" + item.hora === chave;

            });

        // Se já existe, não salva.
        if (horarioJaExiste) {

            return {
                sucesso: false,
                mensagem: "Horário já está ocupado."
            };
        }

        // Salva uma nova linha.
        aba.appendRow([
            dados.data,
            dados.hora,
            dados.nome,
            dados.telefone,
            dados.servico,
            dados.observacao || "",
            new Date()
        ]);

        return {
            sucesso: true,
            mensagem: "Agendamento salvo."
        };

    } catch (erro) {

        return {
            sucesso: false,
            mensagem: erro.toString()
        };

    } finally {

        // Libera o bloqueio.
        bloqueio.releaseLock();
    }
}


// ======================================================
// PEGAR A ABA DA PLANILHA
// ======================================================

function obterAba() {

    // Pega a planilha atual.
    const planilha =
        SpreadsheetApp.getActiveSpreadsheet();

    // Procura a aba pelo nome.
    let aba =
        planilha.getSheetByName(NOME_DA_ABA);

    // Se não existir, cria automaticamente.
    if (!aba) {

        aba =
            planilha.insertSheet(NOME_DA_ABA);

        // Cria os títulos.
        aba.appendRow([
            "Data",
            "Hora",
            "Nome",
            "WhatsApp",
            "Serviço",
            "Observação",
            "Data do registro"
        ]);
    }

    return aba;
}


// ======================================================
// BUSCAR AGENDAMENTOS
// ======================================================

function buscarAgendamentos() {

    // Pega a aba.
    const aba = obterAba();

    // Pega todos os dados.
    const valores = aba.getDataRange().getValues();

    // Array que vai guardar os horários.
    const agendamentos = [];

    // Começa na linha 2 porque a linha 1 tem os títulos.
    for (let i = 1; i < valores.length; i++) {

        // Se não houver data ou hora, ignora.
        if (!valores[i][0] || !valores[i][1]) {
            continue;
        }

        // Converte a data para o formato YYYY-MM-DD.
        const data = formatarDataPlanilha(valores[i][0]);

        // Converte a hora para HH:MM.
        const hora = formatarHoraPlanilha(valores[i][1]);

        agendamentos.push({
            data: data,
            hora: hora
        });
    }

    return {
        agendamentos: agendamentos
    };
}


// ======================================================
// FORMATAR DATA DA PLANILHA
// ======================================================

function formatarDataPlanilha(valor) {

    // Se o valor já for texto, retorna como está.
    if (typeof valor === "string") {
        return valor;
    }

    // Cria uma data.
    const data = new Date(valor);

    const ano = data.getFullYear();

    const mes =
        String(data.getMonth() + 1).padStart(2, "0");

    const dia =
        String(data.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}


// ======================================================
// FORMATAR HORA DA PLANILHA
// ======================================================

function formatarHoraPlanilha(valor) {

    // Se for texto, tenta usar diretamente.
    if (typeof valor === "string") {
        return valor.substring(0, 5);
    }

    const data = new Date(valor);

    const hora =
        String(data.getHours()).padStart(2, "0");

    const minuto =
        String(data.getMinutes()).padStart(2, "0");

    return `${hora}:${minuto}`;
}
