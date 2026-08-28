const { users, getNextId } = require('../data/users');

// POST - Criar usuário
exports.createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Nome e e-mail são obrigatórios"
    });
  }

  const user = {
    id: getNextId(),
    name,
    email
  };

  users.push(user);

  res.status(201).json({
    data: user
  });
};

// GET - Listar usuários
exports.getUsers = (req, res) => {
  res.status(200).json({
    data: users
  });
};

// GET - Buscar usuário por ID
exports.getUserById = (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      error: "Usuário não encontrado"
    });
  }

  res.status(200).json({
    data: user
  });
};

// PUT - Atualizar usuário
exports.updateUser = (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Usuário não encontrado"
    });
  }

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Nome e e-mail são obrigatórios"
    });
  }

  users[index] = {
    id,
    name,
    email
  };

  res.status(200).json({
    data: users[index]
  });
};

// DELETE - Excluir usuário
exports.deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Usuário não encontrado"
    });
  }

  users.splice(index, 1);

  res.status(204).send();
};