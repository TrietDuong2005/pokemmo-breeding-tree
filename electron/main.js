// PBTC (PokeMMO Breeding Tree Calculator) - cửa sổ ứng dụng desktop.
// Toàn bộ app nằm trong index.html; ảnh mặc định nằm trong thư mục images/ và được đóng gói vào app.asar.
const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Giữ nguyên thư mục dữ liệu của bản 1.0.0 (tên cũ "Cay lai tao PokeMMO"),
// để người dùng cập nhật lên bản mới không mất tiến độ, kho và lịch sử.
app.setPath('userData', path.join(app.getPath('appData'), 'Cay lai tao PokeMMO'));

if (!app.requestSingleInstanceLock()) {
  app.quit();
}

const ROOT = path.join(__dirname, '..');
let win = null;

// Đọc ảnh mặc định trong thư mục images/ cho tính năng xuất PNG (trang file:// không tự đọc được ảnh vào canvas)
ipcMain.handle('pbtc:read-image', async (_e, rel) => {
  if (typeof rel !== 'string' || !/^images\/(items|pokemon)\/[\w.-]+\.(png|gif|webp)$/i.test(rel)) return null;
  try {
    const buf = await fs.promises.readFile(path.join(ROOT, rel));
    const ext = path.extname(rel).slice(1).toLowerCase();
    return `data:image/${ext === 'gif' ? 'gif' : ext === 'webp' ? 'webp' : 'png'};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
});

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 380,
    minHeight: 560,
    title: 'PBTC - PokeMMO Breeding Tree Calculator',
    icon: path.join(ROOT, 'build', 'icon.png'),
    backgroundColor: '#ffffff',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: !app.isPackaged
    }
  });

  Menu.setApplicationMenu(null);
  win.loadFile(path.join(ROOT, 'index.html'));

  // Liên kết ra ngoài mở bằng trình duyệt mặc định
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file:')) {
      e.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });
}

app.on('second-instance', () => {
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
