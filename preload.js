const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('browserApi', {
  normalizeUrl: (input) => ipcRenderer.invoke('normalize-url', input),
});
