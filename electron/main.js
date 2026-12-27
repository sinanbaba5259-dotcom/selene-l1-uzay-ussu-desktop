"use strict";

const path = require("path");
const { app, BrowserWindow, Menu } = require("electron");

let mainWindow = null;

function sendCmd(action, value = null) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("selene:command", { action, value });
  }
}

function createMenu() {
  const template = [
    {
      label: "Uygulama",
      submenu: [
        {
          label: "Tam Ekran Aç/Kapat",
          accelerator: "F11",
          click: () => {
            if (mainWindow) mainWindow.setFullScreen(!mainWindow.isFullScreen());
          }
        },
        { role: "reload", label: "Yeniden Yükle" },
        { type: "separator" },
        { role: "quit", label: "Çıkış" }
      ]
    },
    {
      label: "Üs Modları",
      submenu: [
        { label: "İstasyon & Mimari", accelerator: "CmdOrCtrl+1", click: () => sendCmd("mode", "station") },
        { label: "AEGIS Kalkan & Savunma", accelerator: "CmdOrCtrl+2", click: () => sendCmd("mode", "defense") },
        { label: "Gezegen Gözlemevi", accelerator: "CmdOrCtrl+3", click: () => sendCmd("mode", "observatory") },
        { label: "Uzay Aracı & Sefer", accelerator: "CmdOrCtrl+4", click: () => sendCmd("mode", "fleet") },
        { type: "separator" },
        { label: "Güneş Sistemi & L1 Haritası", accelerator: "CmdOrCtrl+M", click: () => sendCmd("map") }
      ]
    },
    {
      label: "Kalkan & Senaryolar",
      submenu: [
        { label: "AEGIS Kalkanı Aç / Kapat", accelerator: "CmdOrCtrl+K", click: () => sendCmd("toggleShields") },
        { label: "KALKAN-İHA Filosu Kaldır (6x)", accelerator: "CmdOrCtrl+D", click: () => sendCmd("drones") },
        { label: "Gök-Mızrak Raygun Ateşle", accelerator: "CmdOrCtrl+G", click: () => sendCmd("railgun") },
        { label: "L1 Yerçekimi Saptırıcı", accelerator: "CmdOrCtrl+L", click: () => sendCmd("gravity") },
        { label: "EMP Şok Dalgası Ateşle", accelerator: "CmdOrCtrl+E", click: () => sendCmd("emp") },
        { label: "Kalkanları %100 Doldur", accelerator: "CmdOrCtrl+R", click: () => sendCmd("overcharge") },
        { type: "separator" },
        { label: "Senaryo 1: Keşif İHA Sürüsü", click: () => sendCmd("scenario", "swarm") },
        { label: "Senaryo 2: Plazma Fırkateyni Kuşatması", click: () => sendCmd("scenario", "frigate") },
        { label: "Senaryo 3: Leviathan Ana Gemi Süper-Işını", click: () => sendCmd("scenario", "leviathan") },
        { label: "Senaryo 4: Tam Ölçekli İstila (Kıyamet Testi)", click: () => sendCmd("scenario", "armageddon") },
        { label: "Senaryo 5: Mutlak Engelleme (5 Katman Otonom)", click: () => sendCmd("scenario", "full_defense") },
        { type: "separator" },
        { label: "Saldırıyı Durdur & Kalibre Et", click: () => sendCmd("stopScenario") }
      ]
    },
    {
      label: "Sinema & Görünüm",
      submenu: [
        { label: "IMAX Sinema Modu", accelerator: "CmdOrCtrl+I", click: () => sendCmd("cinema") },
        { label: "Sinematik Uzay Sesi Aç/Kapat", accelerator: "CmdOrCtrl+S", click: () => sendCmd("audio") },
        { type: "separator" },
        { role: "toggleDevTools", label: "Geliştirici Araçları" }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1480,
    height: 920,
    minWidth: 1024,
    minHeight: 680,
    title: "SELENE-L1 Uzay Üssü — AEGIS Kuantum Kalkan Simülatörü",
    backgroundColor: "#02050a",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      webgl: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, "..", "renderer", "index.html"));
  createMenu();
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
