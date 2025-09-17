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

let loadAutomationData = async () =>{
  return await ipcRenderer.invoke("loadAutomationData");
}

let saveAutomationData = (automationData) => {
  console.log("BRIDGE: ",automationData)
  ipcRenderer.send("saveAutomationData", automationData);
};

let saveModelData = (modelData) => {
  console.log("BRIDGE: ",modelData)
  ipcRenderer.send("saveModelData", modelData);
};

let loadModelData = async () =>{
  return await ipcRenderer.invoke("loadModelData");
}

let startAutomation = (data) =>{
  ipcRenderer.send("startAutomation",data);
}

let openFile = async (modelPath) =>{
  return await ipcRenderer.invoke("openFile",modelPath);
}

let onPythonData = (callback) => {
  ipcRenderer.on('python-data', (_,data) => callback(data));
}

let saveImage = (dataUrl) => ipcRenderer.send("save-image", dataUrl);

let bridge = {
  saveData,
  loadData,
  loadAutomationData,
  loadModelData,
  saveModelData,
  saveAutomationData,
  startAutomation,
  openFile,
  onPythonData,
  saveImage
};

contextBridge.exposeInMainWorld("Bridge", bridge);