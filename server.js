const express = require('express');
const app = express();

// BUG: XSS — input do usuário inserido no HTML sem sanitização
// Um atacante pode injetar scripts: ?name=<script>document.cookie</script>
// Corrigir escapando os caracteres HTML especiais: & < > " '

app.get('/greet', (req, res) => {
  const name = req.query.name || 'Visitante';
  res.setHeader('Content-Type', 'text/html');
  // VULNERÁVEL
  res.send(`<!DOCTYPE html><html><body><h1>Olá, ${name}!</h1></body></html>`);
});

// Esta rota retorna JSON — o name já deve estar sanitizado antes de ser salvo
app.post('/comments', (req, res) => {
  const { author, text } = req.body || {};
  // TODO: sanitizar author e text antes de retornar
  res.status(201).json({ id: 1, author, text });
});

app.listen(3000);
