const express = require('express');
const axios = require('axios');

const app = express();
const cheerio = require('cheerio');
const port = 3000;
const path = require('path'); // Importe o módulo 'path' do Node.js


app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});


app.post('/search', async (req, res) => {
  const query = req.body.query;
  const searchUrl = `https://www.google.com/search?q=${query}`;
  try {
    const response = await axios.get(searchUrl);

    // Use Cheerio para carregar e manipular o HTML dos resultados da pesquisa.
    const $ = cheerio.load(response.data);

    // Substitua o botão de pesquisa original pelo seu ícone de imagem personalizado.
    const imagePath = '/smallsearchicon.png'; // Caminho da imagem
    const imageElement = `<img src="${imagePath}" alt="Pesquisar">`;

    // Substitua o botão original pelo elemento de imagem.
    $('#qdClwb').replaceWith(imageElement);

    // Renderize a página personalizada com os resultados manipulados.
    const paginaResultados = `
      <html>
      <head>
        <link rel="stylesheet" type="text/css" href="/styles.css">
      </head>
      <body>
        <div id="header">
          <h1>Resultados da Pesquisa</h1>
        </div>
        <div id="results">
          ${$.html()} <!-- Inclui os resultados manipulados -->
        </div>
      </body>
      </html>
    `;

    res.send(paginaResultados);
  } catch (error) {
    res.status(500).send('Erro ao buscar resultados.');
  }
});

  

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});


