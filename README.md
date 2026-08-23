# Gabriela Gaspar Nail Design

Site de Nail Design feito com:

- HTML
- CSS
- JavaScript
- Google Sheets
- Google Apps Script

## Estrutura

```text
gabriela-gaspar-nail-design/
│
├── index.html
├── style.css
├── dados.js
├── script.js
│
├── assets/
│   ├── logo.png
│   └── unhas/
│       ├── unha-1.png
│       ├── unha-2.png
│       ├── unha-3.png
│       ├── unha-4.png
│       ├── unha-5.png
│       └── unha-6.png
│
└── appscript/
    └── Code.gs
```

## 1. Personalizar WhatsApp

Abra `dados.js` e procure:

```javascript
whatsapp: "5511999999999",
```

Troque pelo número da Gabriela.

Exemplo:

```javascript
whatsapp: "5511987654321",
```

Use somente números.

## 2. Personalizar horários

No mesmo arquivo:

```javascript
horarioInicial: 8,
horarioFinal: 20,
```

O site cria automaticamente:

08:00  
10:00  
12:00  
14:00  
16:00  
18:00  
20:00

Para começar às 09:00 e terminar às 19:00:

```javascript
horarioInicial: 9,
horarioFinal: 19,
```

## 3. Personalizar serviços

No `dados.js`, altere:

```javascript
const SERVICOS = [...]
```

Você pode trocar nome, descrição e preço.

## 4. Colocar fotos reais das unhas

Substitua os arquivos:

```text
assets/unhas/unha-1.png
assets/unhas/unha-2.png
...
assets/unhas/unha-6.png
```

por fotos PNG transparentes.

Mantenha os mesmos nomes para não precisar alterar o código.

## 5. Conectar ao Google Sheets

1. Crie uma planilha no Google Sheets.
2. Abra `Extensões > Apps Script`.
3. Cole o conteúdo de `appscript/Code.gs`.
4. Clique em `Implantar`.
5. Clique em `Nova implantação`.
6. Selecione `Aplicativo da Web`.
7. Execute como: `Eu`.
8. Quem tem acesso: `Qualquer pessoa`.
9. Autorize o aplicativo.
10. Copie a URL.
11. Abra `dados.js`.
12. Cole a URL aqui:

```javascript
planilhaURL: "COLE_AQUI_A_URL_DO_SEU_GOOGLE_APPS_SCRIPT"
```

## 6. Como funciona o agendamento

A cliente:

1. coloca o nome;
2. coloca o WhatsApp;
3. escolhe o serviço;
4. escolhe a data;
5. escolhe um horário;
6. confirma.

O site:

- verifica horários já ocupados;
- registra o agendamento na planilha;
- bloqueia o horário;
- abre o WhatsApp da Gabriela;
- envia automaticamente a mensagem com os dados do agendamento.

## 7. Publicar o site

Você pode colocar os arquivos em:

- GitHub Pages
- Netlify
- Vercel
- qualquer hospedagem de HTML/CSS/JS

O Google Apps Script continua sendo usado somente como backend da agenda.

## Observação

Antes de publicar para clientes reais, teste primeiro com uma planilha de teste.
