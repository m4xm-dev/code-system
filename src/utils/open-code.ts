//* finished

import { Command } from '@tauri-apps/plugin-shell';

const openInVSCode = async (path: string) => {
    try {
        const command = Command.create('abrir-vscode', [path]);

        const output = await command.execute();

        if (output.code !== 0) {
            console.error(`Error de ejecución: ${output.stderr}`);
        }
    } catch (err) {
        console.error("Error detallado:", err);
    }
}

export default openInVSCode;