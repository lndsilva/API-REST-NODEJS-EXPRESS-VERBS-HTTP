const express = require('express');
const app = express();
const pool = require('./db'); // Conexão MySQL
const port = 3000;

app.use(express.json());

/*
  Supondo que exista uma tabela como:

  CREATE TABLE itens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL
  );
*/

// GET - Buscar todos os itens
app.get('/itens', async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM itens");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// GET - Buscar item por ID
app.get('/itens/:id', async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM itens WHERE id = ?", [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ erro: "Item não encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// POST - Criar novo item
app.post('/itens', async (req, res) => {
  try {
    const { nome } = req.body;

    const [result] = await pool.query(
      "INSERT INTO itens (nome) VALUES (?)", [nome]
    );

    res.status(201).json({
      id: result.insertId,
      nome
    });

  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// PUT - Atualizar item
app.put('/itens/:id', async (req, res) => {
  try {
    const { nome } = req.body;

    const [result] = await pool.query(
      "UPDATE itens SET nome = ? WHERE id = ?",
      [nome, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: "Item não encontrado" });
    }

    res.json({
      id: req.params.id,
      nome
    });

  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// DELETE - Remover item
app.delete('/itens/:id', async (req, res) => {
  try {
    const [result] = await pool.query(
      "DELETE FROM itens WHERE id = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: "Item não encontrado" });
    }

    res.json({ mensagem: "Item removido com sucesso" });

  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});