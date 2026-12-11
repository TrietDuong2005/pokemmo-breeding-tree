// Chép index.html và ảnh của app vào mobile/www để Capacitor đóng gói thành APK.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const www = path.join(__dirname, 'www');

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'icon-192.png', 'icon-512.png']) {
  fs.copyFileSync(path.join(root, f), path.join(www, f));
}
fs.cpSync(path.join(root, 'images'), path.join(www, 'images'), {
  recursive: true,
  filter: (src) => !src.endsWith('DOC-TOI.txt')
});
console.log('Đã chép app vào mobile/www');
