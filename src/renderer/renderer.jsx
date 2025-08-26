/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.js` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

// import './index.css';
// import { Routes } from './routes';

// function renderer(){
//     return(
//         <div>
//         <Routes/>
//         </div>
//     )
// }
// export default renderer;
// console.log('👋 This message is being logged by "renderer.js", included via Vite');

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Header from "./components/header.jsx";

import { Routes } from "./routes";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header/>
    <Routes />
  </React.StrictMode>
);

console.log('👋 This message is being logged by "renderer.jsx", included via Vite');
