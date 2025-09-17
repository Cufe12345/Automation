import { app, BrowserWindow, dialog, ipcMain } from 'electron';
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

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

ipcMain.on("startAutomation", async (_sender,automationData) => {
  const outputFilePath = path.join(__dirname, "output.txt");
  console.log(outputFilePath);
  if(fs.existsSync(outputFilePath)){
    await fs.promises.unlink(outputFilePath);
  }

  let pythonPath = path.join(__dirname,"automationHelper.py");
  console.log(pythonPath);
  
  let pythonProcess = spawn("python", [pythonPath])

  let buffer = "";

  pythonProcess.stdout.on("data", (data) => {
    buffer += data.toString();

    let parts = buffer.split("\n");
    buffer = parts.pop();

    for (const msg of parts){
      if (msg.trim() !== ""){
        // console.log(`Recieved ${msg}`);
        let message = null;
        switch (msg[0]){
          case '0':
            mainWindow.webContents.send('python-data', "Started Successfully");
            message ="Loading model...";
            const content = "0" + automationData.models[0].modelPath + "*" + automationData.models[0].weightsPath;
            pythonProcess.stdin.write(content + "\n");
            break;
          case '1':
            message = "Failed to open model, make sure you have a valid path and model is a json file";
            break;
          case '2':
            message = "Failed to load weights. Make sure path is correct and weights are valid for model";
            break;
          case '3':
            message = "Loaded model Successfully";
            break;
          case '4':
            message = "Failed to find person in image";
            break;
          case '5':
            message = "Image size is too small something went wrong";
            break;
          case '6':
            message = `Result: ${msg}`;
            break;
          case '7':
            message = "Failed to extract weight and model path";
            break;
          case '8':
            message = "No model loaded, cant make a prediction";
            break;
          default:
            message = `Other: ${msg}`;
            break;
        }

        mainWindow.webContents.send('python-data', message)
        console.log(message);
      }
    }
  })
  pythonProcess.stderr.on("data", (data) => {
    console.error(`Python Error: ${data}`);
  })
  pythonProcess.on("close", (code) => {
    console.log(`python exit with code ${code}`);
  })

  // const content = "0" + data.models[0].modelPath + "*" + data.models[0].weightsPath;
  // pythonProcess.stdin.write(content + "\n");
  // console.log(content)
  // console.log("Wrote to python");

  // while (!fs.existsSync(outputFilePath)) {
  //   await wait(2000);
  // }
  console.log("Complete");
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

ipcMain.handle("openFile", async(_sender,modelPath) =>{
  const filters = modelPath ?
    [{ name: "JSON Files", extensions: ["json"] }] :
    [{ name: "HDF5 Files", extensions: ["h5"] }];
  const {canceled,filePaths} = await dialog.showOpenDialog({
    properties: ["openFile"],
      filters
  });
  if(canceled){
    return null;
  }
  else{
    return filePaths[0];
  }
})

ipcMain.on("save-image", (event, dataUrl) =>{
  const base64Data = dataUrl.replace(/^data:image\/png;base64,/,"");

  const filePath = path.join(__dirname, "input.png");

  fs.writeFile(filePath, base64Data, "base64", (err) =>{
    if(err){
      console.error("Error saving image:",err);
    }
    else{
      console.log("Image saved");
    }
  })
})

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
