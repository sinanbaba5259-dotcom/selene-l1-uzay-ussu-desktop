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
        { label: "1. Şahıs Kokpit & Köprü", accelerator: "CmdOrCtrl+3", click: () => sendCmd("mode", "cockpit") },
        { label: "ARTEMİS-AY Madencilik Üssü", accelerator: "CmdOrCtrl+4", click: () => sendCmd("mode", "lunar") },
        { label: "Gezegen Gözlemevi", accelerator: "CmdOrCtrl+5", click: () => sendCmd("mode", "observatory") },
        { label: "Filo, İniş & Koloni", accelerator: "CmdOrCtrl+6", click: () => sendCmd("mode", "fleet") },
        { type: "separator" },
        { label: "Kaptan Köşkü (360° Kupola)", click: () => sendCmd("cockpitView", "bridge") },
        { label: "Alpha Biyosfer Serası (Yürüyüş)", click: () => sendCmd("cockpitView", "biosphere") },
        { label: "Ares-IX Kokpit (Manuel Uçuş)", click: () => sendCmd("cockpitView", "pilot") },
        { type: "separator" },
        { label: "Güneş Sistemi & L1 Haritası", accelerator: "CmdOrCtrl+M", click: () => sendCmd("map") }
      ]
    },
    {
      label: "Kalkan, Süper Silahlar & Hava",
      submenu: [
        { label: "AEGIS Kalkanı Aç / Kapat", accelerator: "CmdOrCtrl+K", click: () => sendCmd("toggleShields") },
        { label: "Helios Güneş Aynası Lazeri", accelerator: "CmdOrCtrl+H", click: () => sendCmd("helios") },
        { label: "12x AEGIS Uydu Çemberi Aç/Kapat", click: () => sendCmd("satellites") },
        { label: "KALKAN-İHA Filosu Kaldır (6x)", accelerator: "CmdOrCtrl+D", click: () => sendCmd("drones") },
        { label: "Gök-Mızrak Raygun Ateşle", accelerator: "CmdOrCtrl+G", click: () => sendCmd("railgun") },
        { label: "L1 Yerçekimi Saptırıcı", accelerator: "CmdOrCtrl+L", click: () => sendCmd("gravity") },
        { label: "EMP Şok Dalgası Ateşle", accelerator: "CmdOrCtrl+E", click: () => sendCmd("emp") },
        { label: "Üs Onarım Robotlarını Sevk Et", click: () => sendCmd("repair") },
        { label: "Kalkanları %100 Doldur", accelerator: "CmdOrCtrl+R", click: () => sendCmd("overcharge") },
        { type: "separator" },
        { label: "Güneş Fırtınası (CME) Simülasyonu", click: () => sendCmd("cme") },
        { label: "Asteroit Kuşağı Yağmuru (6x)", click: () => sendCmd("asteroids") },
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
        { label: "ATENA AI Türkçe Sesli Komuta", accelerator: "CmdOrCtrl+T", click: () => sendCmd("voiceAi") },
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
    title: "SELENE-L1 Uzay Üssü v3.0 — AEGIS Savunma, Kokpit, Artemis Ay Üssü & Koloni Simülatörü",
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
