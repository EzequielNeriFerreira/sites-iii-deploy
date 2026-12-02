const fs = require("fs");
const path = require("path");

const pastaFinal = path.join(__dirname, "dist");
const arquivos = ["index.html", "style.css", "script.js"];

if (!fs.existsSync(pastaFinal)) {
  fs.mkdirSync(pastaFinal);
}

for (const arquivo of arquivos) {
  fs.copyFileSync(
    path.join(__dirname, arquivo),
    path.join(pastaFinal, arquivo)
  );
}

console.log("Build feito!");
