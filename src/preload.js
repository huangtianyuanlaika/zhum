const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("petApp", {
  hide: () => ipcRenderer.send("pet:hide")
});
