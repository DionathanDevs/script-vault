import { app, BrowserWindow, ipcMain } from 'electron';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.cjs'),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    if (isDev) {
        win.loadURL(process.env.VITE_SCRIPT_DEV_URL || 'http://localhost:5173');
        // win.webContents.openDevTools();
    } else {
        // Assume built vite output is in ../dist
        win.loadFile(path.join(__dirname, '../dist/index.html'));
    }
}

app.whenReady().then(async () => {
    // Start unified API backend internally
    process.env.SCRIPT_DB_PATH = path.join(app.getPath('userData'), 'db.sqlite');
    process.env.SCRIPT_ENV_PORT = process.env.SCRIPT_ENV_PORT || '14144';
    process.env.NODE_ENV = app.isPackaged ? 'production' : 'development';

    try {
        const { default: createApp } = await import('./server/app.js');
        const { knexInstance } = await import('./server/db/database.js');

        await knexInstance.migrate.latest();
        const serverApp = createApp();
        serverApp.listen(process.env.SCRIPT_ENV_PORT, () => {
            console.log(`[ScriptVault] Internal API running on port ${process.env.SCRIPT_ENV_PORT}`);
        });
    } catch (err) {
        console.error("Failed to start embedded API:", err);
    }

    // Handle Run PowerShell request
    ipcMain.handle('run-powershell', async (event, scriptContent) => {
        return new Promise((resolve, reject) => {
            // Write script content to a temporary file or run directly? 
            // Running directly using powershell -Command can be tricky with quotes.
            // But let's start with a base64 encoded command or just directly passing it.
            // Using Base64 helps avoiding quote escaping issues in powershell.
            const b64Cmd = Buffer.from(scriptContent, 'utf-16le').toString('base64');
            const psCommand = process.platform === 'win32'
                ? `powershell.exe -EncodedCommand ${b64Cmd}`
                : `pwsh -EncodedCommand ${b64Cmd}`;

            exec(psCommand, (error, stdout, stderr) => {
                if (error) {
                    console.error(`PS exec error: ${error}`);
                    // Fallback para bash no linux caso pwsh (powershell) não exista
                    if (error.message.includes('not found') && process.platform !== 'win32') {
                        exec(`bash -c "${scriptContent.replace(/"/g, '\\"')}"`, (bashErr, bashOut, bashErrOut) => {
                            if (bashErr) {
                                resolve({ success: false, output: bashErrOut || bashErr.message });
                                return;
                            }
                            resolve({ success: true, output: bashOut, stderr: bashErrOut });
                        });
                        return;
                    }

                    resolve({ success: false, output: stderr || error.message });
                    return;
                }
                resolve({ success: true, output: stdout, stderr: stderr });
            });
        });
    });

    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
