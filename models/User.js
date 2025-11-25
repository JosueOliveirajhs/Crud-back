// Simulando um banco de dados em memória
let users = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    phone: '(11) 99999-9999',
    createdAt: new Date().toISOString()
  },
  {
    id: '2', 
    name: 'Maria Santos',
    email: 'maria@email.com',
    phone: '(11) 88888-8888',
    createdAt: new Date().toISOString()
  }
];

module.exports = {
  users
};