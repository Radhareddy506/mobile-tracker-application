const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  deleteFiles: () => ipcRenderer.invoke("delete-files"),
});
