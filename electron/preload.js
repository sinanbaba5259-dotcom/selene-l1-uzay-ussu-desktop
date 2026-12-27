"use strict";

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("seleneDesktop", {
  version: "2.0.0",
  isDesktop: true,
  onCommand: (handler) => {
    if (typeof handler !== "function") return;
    ipcRenderer.on("selene:command", (_event, payload) => handler(payload));
  }
});
