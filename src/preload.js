const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("petApp", {
  hide: () => ipcRenderer.send("pet:hide"),
  openMenu: () => ipcRenderer.send("pet:open-menu"),
  startDrag: () => ipcRenderer.send("pet:drag-start"),
  moveDrag: () => ipcRenderer.send("pet:drag-move"),
  endDrag: () => ipcRenderer.send("pet:drag-end"),
  onSettings: (callback) => {
    ipcRenderer.on("pet:settings", (_event, settings) => callback(settings));
  }
});
