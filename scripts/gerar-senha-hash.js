const bcrypt = require('bcryptjs');
const senha = process.argv[2];
const pepper = process.argv[3] || process.env.LOGIN_PEPPER || '';
if (!senha || senha.length < 10) {
  console.error('Use: node scripts/gerar-senha-hash.js "SuaSenhaForte123!" "PEPPER_OPCIONAL"');
  console.error('A senha precisa ter pelo menos 10 caracteres.');
  process.exit(1);
}
const hash = bcrypt.hashSync(String(senha) + String(pepper), 12);
console.log(hash);
