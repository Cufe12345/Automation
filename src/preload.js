// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
const { contextBridge, ipcMain, ipcRenderer } = require("electron");

let saveData = (cameraLabel, cameraDeviceId) => {
  let data = { cameraLabel, cameraDeviceId };
  console.log(data);
  console.log("RAN THIS SOMEHOW");
  ipcRenderer.send("saveData", data);
};

let loadData = async () =>{
    return await ipcRenderer.invoke("loadData");
}

let loadAutomationsData = async () =>{
  return await ipcRenderer.invoke("loadAutomationsData");
}

let bridge = {
  saveData,
  loadData,
  loadAutomationsData
};

contextBridge.exposeInMainWorld("Bridge", bridge);