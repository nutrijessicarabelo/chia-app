// Monta a pasta www/ que vai dentro do app do iPhone.
// Leva o app e as imagens. Deixa de fora os PDFs (o app abre pelo site),
// as páginas de venda (a Apple não aceita indicar compra fora da loja) e arquivos internos.
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const destino = path.join(raiz, 'www');

const IGNORAR_PASTAS = new Set(['.git', 'node_modules', 'www', 'ios', 'android', 'scripts', 'assets', 'resources']);
const IGNORAR_ARQUIVOS = new Set([
  'package.json', 'package-lock.json', 'capacitor.config.json', 'codemagic.yaml',
  'venda.html', 'venda-en.html', 'sw.js', '.gitignore', 'COMO_PUBLICAR_IOS.md'
]);
const IGNORAR_EXTENSOES = new Set(['.pdf', '.md']);

fs.rmSync(destino, { recursive: true, force: true });

function copiar(origem, alvo) {
  for (const item of fs.readdirSync(origem, { withFileTypes: true })) {
    const de = path.join(origem, item.name);
    const para = path.join(alvo, item.name);
    if (item.isDirectory()) {
      if (IGNORAR_PASTAS.has(item.name)) continue;
      copiar(de, para);
    } else {
      if (IGNORAR_ARQUIVOS.has(item.name) || IGNORAR_EXTENSOES.has(path.extname(item.name).toLowerCase())) continue;
      fs.mkdirSync(alvo, { recursive: true });
      fs.copyFileSync(de, para);
    }
  }
}

copiar(raiz, destino);
console.log('www/ pronta para o app.');
