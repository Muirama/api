let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

let nextId = 3;

class UserService {
  static getAllUsers() {
    return users;
  }

  static getUserById(id) {
    return users.find(user => user.id === id);
  }

  static createUser(userData) {
    const newUser = {
      id: nextId++,
      name: userData.name,
      email: userData.email
    };
    users.push(newUser);
    return newUser;
  }

  static updateUser(id, userData) {
    const index = users.findIndex(user => user.id === id);
    if (index === -1) return null;
    
    users[index] = {
      ...users[index],
      ...userData,
      id: users[index].id
    };
    return users[index];
  }

  static deleteUser(id) {
    const index = users.findIndex(user => user.id === id);
    if (index === -1) return false;
    
    users.splice(index, 1);
    return true;
  }

  static reset() {
    users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ];
    nextId = 3;
  }
}

module.exports = UserService;
