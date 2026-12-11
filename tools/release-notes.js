// Lấy phần ghi chú của phiên bản hiện tại (trong package.json) từ CHANGELOG.md
// và ghi ra build/release-notes.md để electron-builder đưa lên trang Releases.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const log = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8').replace(/\r\n/g, '\n');

const start = log.search(new RegExp('^## \\[' + version.replace(/\./g, '\\.') + '\\]', 'm'));
if (start < 0) {
  console.error(`CHANGELOG.md chưa có mục "## [${version}]". Hãy thêm ghi chú cho phiên bản này trước khi phát hành.`);
  process.exit(1);
}
const rest = log.slice(start);
const next = rest.slice(1).search(/^## \[/m);
const section = (next < 0 ? rest : rest.slice(0, next + 1)).split('\n').slice(1).join('\n').trim();

const tag = process.env.GITHUB_REF_NAME;
if (tag && tag.startsWith('v') && tag.slice(1) !== version) {
  console.error(`Tag ${tag} không khớp với version ${version} trong package.json.`);
  process.exit(1);
}

fs.mkdirSync(path.join(root, 'build'), { recursive: true });
fs.writeFileSync(path.join(root, 'build', 'release-notes.md'), section + '\n\n---\nPBTC là sản phẩm phi lợi nhuận phục vụ cộng đồng PokeMMO, được xây dựng với sự hỗ trợ của AI. / PBTC is a non-profit community tool built with the help of AI.\n');
console.log(`Đã tạo build/release-notes.md cho phiên bản ${version}.`);
