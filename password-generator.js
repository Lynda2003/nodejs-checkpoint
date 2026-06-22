const generator = require("generate-password");

function generatePassword() {
  const password = generator.generate({
    length: 16,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });
  return password;
}

for (let i = 1; i <= 5; i++) {
  console.log("Mot de passe " + i + " : " + generatePassword());
}