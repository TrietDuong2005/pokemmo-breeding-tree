// Cầu nối nhỏ giữa trang index.html và Electron: phóng to giao diện, đọc ảnh mặc định khi xuất PNG, tự cập nhật.
const { contextBridge, ipcRenderer, webFrame } = require('electron');

contextBridge.exposeInMainWorld('pbtc', {
  desktop: true,
  setZoom: (f) => webFrame.setZoomFactor(Math.min(2, Math.max(0.5, Number(f) || 1))),
  readImage: (rel) => ipcRenderer.invoke('pbtc:read-image', rel),
  info: () => ipcRenderer.invoke('pbtc:info'),
  checkUpdate: () => ipcRenderer.invoke('pbtc:check-update'),
  downloadUpdate: () => ipcRenderer.invoke('pbtc:download-update'),
  installUpdate: () => ipcRenderer.invoke('pbtc:install-update'),
  onUpdate: (cb) => {
    const h = (_e, payload) => cb(payload);
    ipcRenderer.on('pbtc:update', h);
    return () => ipcRenderer.removeListener('pbtc:update', h);
  }
});
