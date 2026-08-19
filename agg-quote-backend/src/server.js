const express = require('express');
const cors = require('cors');
require('dotenv').config();

const quoteRouter = require('./routes/quote');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Agg Translations — quote backend rodando.' });
});

app.use('/api/quote', quoteRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
