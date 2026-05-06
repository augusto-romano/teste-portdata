const { getConnection } = require('../config/database');
const { isNomeValido } = require('../validators/contatoValidator');

const createContato = async (req, res) => {
  const { nome, telefone } = req.body;

  if (!nome || !telefone) {
    return res.status(400).json({ error: 'Nome e telefone são obrigatórios.' });
  }

  if (!isNomeValido(nome)) {
    return res.status(400).json({
      error: 'Nome deve conter pelo menos duas palavras, cada uma com no mínimo 3 letras.',
    });
  }

  try {
    const connection = await getConnection();

    const [result] = await connection.execute(
      'INSERT INTO contatos (nome, telefone) VALUES (?, ?)',
      [nome, telefone]
    );

    const [rows] = await connection.execute('SELECT * FROM contatos WHERE id = ?', [result.insertId]);

    await connection.end();

    return res.status(201).json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao criar contato.' });
  }
};

const listContatos = async (req, res) => {
  try {
    const connection = await getConnection();

    const [rows] = await connection.execute('SELECT * FROM contatos');

    await connection.end();

    return res.status(200).json(rows);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar contatos.' });
  }
};

const updateContato = async (req, res) => {
  const { id } = req.params;
  const { nome, telefone } = req.body;

  if (!nome && !telefone) {
    return res.status(400).json({ error: 'Informe ao menos nome ou telefone para atualizar.' });
  }

  if (nome && !isNomeValido(nome)) {
    return res.status(400).json({
      error: 'Nome deve conter pelo menos duas palavras, cada uma com no mínimo 3 letras.',
    });
  }

  try {
    const connection = await getConnection();

    const [existing] = await connection.execute('SELECT * FROM contatos WHERE id = ?', [id]);

    if (existing.length === 0) {
      await connection.end();
      return res.status(404).json({ error: 'Contato não encontrado.' });
    }

    const novoNome = nome || existing[0].nome;
    const novoTelefone = telefone || existing[0].telefone;

    await connection.execute(
      'UPDATE contatos SET nome = ?, telefone = ? WHERE id = ?',
      [novoNome, novoTelefone, id]
    );

    const [rows] = await connection.execute('SELECT * FROM contatos WHERE id = ?', [id]);

    await connection.end();

    return res.status(200).json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar contato.' });
  }
};

const deleteContato = async (req, res) => {
  const { id } = req.params;

  try {
    const connection = await getConnection();

    const [existing] = await connection.execute('SELECT * FROM contatos WHERE id = ?', [id]);

    if (existing.length === 0) {
      await connection.end();
      return res.status(404).json({ error: 'Contato não encontrado.' });
    }

    await connection.execute('DELETE FROM contatos WHERE id = ?', [id]);

    await connection.end();

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao deletar contato.' });
  }
};

module.exports = { createContato, listContatos, updateContato, deleteContato };
