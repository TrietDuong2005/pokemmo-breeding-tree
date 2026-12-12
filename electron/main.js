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
// Bản Portable (một file .exe) không tự cài đè được; chỉ bản Setup mới tự cập nhật.
const IS_PORTABLE = !!process.env.PORTABLE_EXECUTABLE_DIR;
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

ipcMain.handle('pbtc:info', () => ({
  version: app.getVersion(),
  portable: IS_PORTABLE,
  autoUpdate: app.isPackaged && !IS_PORTABLE
}));

// ===== Tự cập nhật (bản Setup): tải bản mới từ GitHub Releases, cài khi người dùng bấm khởi động lại =====
let updater = null;
function sendUpdate(payload) {
  if (win && !win.isDestroyed()) win.webContents.send('pbtc:update', payload);
}
function setupAutoUpdate() {
  if (!app.isPackaged || IS_PORTABLE) return;
  try {
    ({ autoUpdater: updater } = require('electron-updater'));
  } catch {
    return;
  }
  // Không tự tải: báo cho trang biết có bản mới, trang hỏi người dùng (hoặc tự tải nếu đã bật Tự động cập nhật)
  updater.autoDownload = false;
  updater.autoInstallOnAppQuit = true;
  updater.on('update-available', (i) => sendUpdate({ state: 'available', version: i.version }));
  updater.on('download-progress', (p) => sendUpdate({ state: 'downloading', percent: Math.round(p.percent || 0) }));
  updater.on('update-downloaded', (i) => sendUpdate({ state: 'ready', version: i.version }));
  updater.on('update-not-available', () => sendUpdate({ state: 'latest' }));
  updater.on('error', (err) => sendUpdate({ state: 'error', message: String((err && err.message) || err) }));
  const check = () => updater.checkForUpdates().catch(() => {});
  setTimeout(check, 4000);
  setInterval(check, 6 * 60 * 60 * 1000);
}
ipcMain.handle('pbtc:check-update', async () => {
  if (!updater) return false;
  try { await updater.checkForUpdates(); return true; } catch { return false; }
});
let downloading = false;
ipcMain.handle('pbtc:download-update', async () => {
  if (!updater || downloading) return false;
  downloading = true;
  sendUpdate({ state: 'downloading', percent: 0 });
  try { await updater.downloadUpdate(); return true; } catch (err) {
    sendUpdate({ state: 'error', message: String((err && err.message) || err) });
    return false;
  } finally { downloading = false; }
});
ipcMain.handle('pbtc:install-update', () => {
  if (updater) setImmediate(() => updater.quitAndInstall(false, true));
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

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdate();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
