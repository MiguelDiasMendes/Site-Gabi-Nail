/* =====================================================
   ARQUIVO DE DADOS DO SITE
   Aqui você pode mudar textos, preços, horários e WhatsApp
   sem precisar mexer no restante do código.
   ===================================================== */


/* =====================================================
   CONFIGURAÇÕES PRINCIPAIS
   ===================================================== */

const CONFIG = {

    // Número do WhatsApp da Gabriela.
    // Coloque somente números, incluindo DDI e DDD.
    // Exemplo: 5511999999999
    whatsapp: "5511914277974",

    // Horário inicial dos atendimentos.
    // O site criará horários de 2 em 2 horas.
    horarioInicial: 8,

    // Horário final.
    // Exemplo: 20 significa que o último horário possível será 20:00.
    horarioFinal: 20,

    // URL do Google Apps Script.
    // Depois de publicar o Apps Script, cole a URL aqui.
    planilhaURL: "https://script.google.com/macros/s/AKfycbxmv9QGyYhWnJUwxkjpOVMY9sN-5nEDvSwgkkYGO8QjH3M4gclfLBpokhr57CXdh0EtAg/exec"
};


/* =====================================================
   SERVIÇOS
   ===================================================== */

const SERVICOS = [

    {
        nome: "Molde F1",
        descricao: "Alongamento personalizado em Gel para deixar suas unhas do tamanho e formato que você deseja.",
        preco: "A partir de R$ 100,00"
    },

    {
        nome: "Banho de Gel",
        descricao: "Uma camada de proteção e acabamento elegante para suas unhas naturais.",
        preco: "A partir de R$ 80,00"
    },

    {
        nome: "Esmaltação Clássica",
        descricao: "Esmaltação clássica para deixar suas unhas do jeitinho que vocé imaginou.",
        preco: "A partir de R$ 25,00"
    },
    
    {
        nome: "Pedicure",
        descricao: "Pedicure clássico para deixar suas unhas do jeitinho que vocé imaginou.",
        preco: "A partir de R$ 30,00"
    },

    {
        nome: "Manutenção",
        descricao: "Cuidados para manter suas unhas bonitas e o resultado impecável.",
        preco: "A partir de R$ 80,00"
    },

    {
        nome: "Remoção",
        descricao: "Remoção cuidadosa do procedimento anterior, preservando suas unhas.",
        preco: "A partir de R$ 50,00"
    }
];


/* =====================================================
   GALERIA
   ===================================================== */

const GALERIA = [

    {
        nome: "Molde F1 com decoração",
        imagem: "assets/unhas/unha-1.png"
    },

    {
        nome: "Molde F1 com folhas de ouro",
        imagem: "assets/unhas/unha-2.png"
    },

    {
        nome: "Molde F1 formato quadarado",
        imagem: "assets/unhas/unha-3.png"
    },

    {
        nome: "Pedicure com francesinha",
        imagem: "assets/unhas/unha-4.png"
    },

    {
        nome: "Banho de Gel com matelizado",
        imagem: "assets/unhas/unha-5.png"
    },

    {
        nome: "Molde F1 formato estileto",
        imagem: "assets/unhas/unha-6.png"
    }
];
