// Cầu nối nhỏ giữa trang index.html và Electron: phóng to giao diện, đọc ảnh mặc định khi xuất PNG.
const { contextBridge, ipcRenderer, webFrame } = require('electron');

contextBridge.exposeInMainWorld('pbtc', {
  desktop: true,
  setZoom: (f) => webFrame.setZoomFactor(Math.min(2, Math.max(0.5, Number(f) || 1))),
  readImage: (rel) => ipcRenderer.invoke('pbtc:read-image', rel)
});
