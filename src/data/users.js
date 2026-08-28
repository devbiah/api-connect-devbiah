let users = [
  {
    id: 1,
    name: "João",
    email: "joao@email.com"
  },
  {
    id: 2,
    name: "Maria",
    email: "maria@email.com"
  }
];

let nextId = 3;

function getNextId() {
  return nextId++;
}

module.exports = {
  users,
  getNextId
};