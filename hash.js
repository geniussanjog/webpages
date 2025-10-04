
const bcryptjs = require('bcryptjs');

const passwords = ['password123', 'password456', 'password789', 'password101', 'password112'];

passwords.forEach(password => {
  const salt = bcryptjs.genSaltSync(10);
  const hash = bcryptjs.hashSync(password, salt);
  console.log(`Password: ${password}, Hash: ${hash}`);
});
