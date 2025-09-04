import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';



const fs = require('fs');
const {spawn} = require("child_process")

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#000000',        // background color of title bar
      symbolColor: '#ffffff',  // close/min/max icons
      height: 40
    },
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

ipcMain.on("startAutomation", (_sender,data) => {
  pythonProcess = spawn("python", ["./automationHelper.py"])
});
ipcMain.on("saveData", (_sender,data) => {
  console.log(data);
  let jsonData = JSON.stringify(data);
  fs.writeFileSync("data/data.json",jsonData);
  console.log("Data Saved");
});

ipcMain.handle("loadData", async () => {
  if(fs.existsSync("data/data.json")){
    let data = JSON.parse(fs.readFileSync("data/data.json"))
    console.log("LOADED MAIN:",data);
    return data;
  }
  else{
    console.log("Failed to read");
    return -1;
  }
});

ipcMain.handle("loadAutomationData", async () => {
  if(fs.existsSync("data/automationData.json")){
    let data = JSON.parse(fs.readFileSync("data/automationData.json"))
    console.log("LOADED MAIN:",data);
    return data;
  }
  else{
    console.log("Failed to read");
    return -1;
  }
});

ipcMain.handle("loadModelData", async () => {
  if(fs.existsSync("data/modelData.json")){
    let data = JSON.parse(fs.readFileSync("data/modelData.json"))
    console.log("LOADED MAIN:",data);
    return data;
  }
  else{
    console.log("Failed to read");
    return -1;
  }
});

ipcMain.on("saveModelData", (_sender,data) => {
  console.log(data);
  let jsonData = JSON.stringify(data);
  fs.writeFileSync("data/modelData.json",jsonData);
  console.log("Data Saved");
});

ipcMain.on("saveAutomationData", (_sender,data) => {
  console.log(data);
  let jsonData = JSON.stringify(data);
  fs.writeFileSync("data/automationData.json",jsonData);
  console.log("Data Saved");
});

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, `renderer-build/index.html`));
  }

  // Open the DevTools.
  mainWindow.webContents.openDevTools();

  mainWindow.on('ready-to-show', ()=>mainWindow.show())
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
