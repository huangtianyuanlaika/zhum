const { app, BrowserWindow, Menu, Tray, nativeImage, ipcMain, screen } = require("electron");
const path = require("node:path");

let petWindow;
let tray;
let trayMenu;
let dragOffset;
const petSettings = { style: "cat", count: 1 };

function showPet() {
  if (!petWindow) return;
  if (petWindow.isMinimized()) petWindow.restore();
  petWindow.show();
  petWindow.focus();
}

function togglePet() {
  if (!petWindow) return;
  if (petWindow.isVisible()) petWindow.hide();
  else showPet();
}

function updatePetSettings(key, value) {
  if (key === "style" && ["cat", "bunny", "dog"].includes(value)) {
    petSettings.style = value;
  } else if (key === "count" && [1, 2, 3].includes(value)) {
    petSettings.count = value;
  } else {
    return;
  }
  petWindow?.webContents.send("pet:settings", { ...petSettings });
  trayMenu = createTrayMenu();
  tray?.setContextMenu(trayMenu);
}

function createTrayMenu() {
  return Menu.buildFromTemplate([
    { label: "显示 / 隐藏宠物", click: togglePet },
    { type: "separator" },
    {
      label: "宠物样式",
      submenu: [
        {
          label: "小猫",
          type: "radio",
          checked: petSettings.style === "cat",
          click: () => updatePetSettings("style", "cat")
        },
        {
          label: "兔兔",
          type: "radio",
          checked: petSettings.style === "bunny",
          click: () => updatePetSettings("style", "bunny")
        },
        {
          label: "小狗",
          type: "radio",
          checked: petSettings.style === "dog",
          click: () => updatePetSettings("style", "dog")
        }
      ]
    },
    {
      label: "宠物数量",
      submenu: [1, 2, 3].map((count) => ({
        label: `${count} 只`,
        type: "radio",
        checked: petSettings.count === count,
        click: () => updatePetSettings("count", count)
      }))
    },
    { type: "separator" },
    { label: "退出", click: () => app.quit() }
  ]);
}

function createTray() {
  const iconSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <rect x="2" y="2" width="28" height="28" rx="10" fill="#ffb562"/>
      <path d="M7 12 8 5l7 5m2 0 7-5 1 7" fill="#fff1d7" stroke="#58402f" stroke-width="1.8" stroke-linejoin="round"/>
      <ellipse cx="16" cy="18" rx="10" ry="8" fill="#fff1d7" stroke="#58402f" stroke-width="1.8"/>
      <circle cx="12" cy="17" r="1.2" fill="#58402f"/><circle cx="20" cy="17" r="1.2" fill="#58402f"/>
      <path d="m15 19 1 1 1-1" fill="#f28d87" stroke="#58402f" stroke-width="1"/>
    </svg>`;
  const image = nativeImage.createFromDataURL(
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(iconSvg)}`
  );
  tray = new Tray(image);
  tray.setToolTip("桌面小伙伴");
  trayMenu = createTrayMenu();
  tray.setContextMenu(trayMenu);
  tray.on("click", togglePet);
}

function createWindow() {
  petWindow = new BrowserWindow({
    width: 320,
    height: 360,
    minWidth: 320,
    maxWidth: 320,
    minHeight: 360,
    maxHeight: 360,
    show: false,
    frame: false,
    transparent: true,
    resizable: false,
    maximizable: false,
    minimizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  petWindow.loadFile(path.join(__dirname, "index.html"));
  petWindow.webContents.on("did-finish-load", () => {
    petWindow.webContents.send("pet:settings", { ...petSettings });
  });
  petWindow.once("ready-to-show", () => showPet());
  petWindow.on("closed", () => {
    petWindow = null;
  });
  petWindow.on("close", (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      petWindow.hide();
    }
  });
}

ipcMain.on("pet:hide", () => petWindow?.hide());
ipcMain.on("pet:open-menu", () => {
  if (petWindow?.isVisible()) trayMenu?.popup({ window: petWindow });
});
ipcMain.on("pet:drag-start", () => {
  if (!petWindow?.isVisible()) return;
  const cursor = screen.getCursorScreenPoint();
  const [x, y] = petWindow.getPosition();
  dragOffset = { x: cursor.x - x, y: cursor.y - y };
});
ipcMain.on("pet:drag-move", () => {
  if (!petWindow?.isVisible() || !dragOffset) return;
  const cursor = screen.getCursorScreenPoint();
  petWindow.setPosition(cursor.x - dragOffset.x, cursor.y - dragOffset.y);
});
ipcMain.on("pet:drag-end", () => {
  dragOffset = undefined;
});

app.on("before-quit", () => {
  app.isQuitting = true;
});

app.whenReady().then(() => {
  app.setAppUserModelId("com.zhum.desktop-pet");
  createWindow();
  createTray();
});
