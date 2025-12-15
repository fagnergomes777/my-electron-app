const { app, BrowserWindow, ipcMain, nativeTheme, Menu, shell } = require("electron");

let sobreWindows = null;

function createWindow() {
  nativeTheme.themeSource = "dark";

  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));

  win.loadFile("./src/app/index.html");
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

ipcMain.on("abrir-janela-sobre", () => {
  if (sobreWindows === null) {
    sobreWindows = new BrowserWindow({
      width: 300,
      height: 220,

      alwaysOnTop: true,

      autoHideMenuBar: true,

      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
      },
    });

    sobreWindows.on("closed", () => {
      sobreWindows = null;
    });
  }

  sobreWindows.loadFile("./src/app/sobre.html");
});

// MENU
const template = [
  {
    label: "Arquivo",
    submenu: [
      {
        label: "Sair",
        click: () => app.quit(),
        accelerator: "Alt+F4",
      },
    ],
  },
  {
    label: "Exibir",
    submenu: [
      {
        label: "Recarregar",
        role: "reload",
      },
      {
        label: "Ferramentas do desenvolvedor",
        role: "toggleDevTools",
      },
      {
        type: "separator",
      },
      {
        label: "Aumentar Zoom",
        role: "zoomIn",
      },
      {
        label: "Restaurar zoom padrão",
        role: "resetZoom"
      },
      {
        label: "Reduzei zoom",
        role: "zoomOut",
      },
    ],
  },
  {
    label: "Ajuda",
    submenu: [
      {
        label: "Documentação",
        click: () => shell.openExternal("https://www.electronjs.org/docs/latest/"),
      }
    ]
  }
];
