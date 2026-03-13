const repository = require('../repository/funcionarioRepository');

module.exports = {
  listar: () => repository.getAll(),
  inserir: (novoFuncionario) => {
    repository.add(novoFuncionario);
    return novoFuncionario;
  },
  atualizar: (id, dados) => {
    const atualizado = repository.update(id, dados);
    return atualizado ? repository.getAll() : null;
  },
  excluir: (id) => {
    repository.delete(id);
    return repository.getAll();
  }
};