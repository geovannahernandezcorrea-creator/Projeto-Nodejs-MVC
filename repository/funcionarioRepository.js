let funcionarios = [
    { id: 1, funcao: 'Gerente', cpf: '111.111.111-11' },
    { id: 2, funcao: 'Programador', cpf: '222.222.222-22' }
  ];
  
  module.exports = {
    getAll: () => funcionarios,
    save: (data) => {
      funcionarios = data;
    },
    add: (novo) => {
      novo.id = funcionarios.length > 0 ? Math.max(...funcionarios.map(f => f.id)) + 1 : 1;
      funcionarios.push(novo);
    },
    update: (id, atualizado) => {
      const index = funcionarios.findIndex(f => f.id === parseInt(id));
      if (index !== -1) {
        funcionarios[index] = { ...funcionarios[index], ...atualizado };
        return true;
      }
      return false;
    },
    delete: (id) => {
      funcionarios = funcionarios.filter(f => f.id !== parseInt(id));
    }
  };