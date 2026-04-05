const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    runPowershell: (scriptContent) => ipcRenderer.invoke('run-powershell', scriptContent)
});
