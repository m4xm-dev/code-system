//* finished
import { open } from '@tauri-apps/plugin-dialog';
import { readDir } from '@tauri-apps/plugin-fs';
import { PROJ } from '../types';
import { v4 } from 'uuid'


const selectProject = async (): Promise<PROJ | undefined> => {
    const selected = await open({ directory: true });
    if (!selected && typeof selected !== 'string') return undefined

    try {
        const name = selected.split(/[\\/]/).pop() || "Untitled";
        const rootEntries = await readDir(selected);

        const fileNames = new Set(rootEntries.map(e => e.name.toLocaleLowerCase()));
        const subDirs = ['src', 'src-tauri'];
        const subDirPromises = subDirs.map(async dir => {
            if (fileNames.has(dir)) {
                const entries = await readDir(`${selected}/${dir}`);
                return entries.map(e => e.name.toLocaleLowerCase())
            }
            return []
        })
        const extraFiles = (await Promise.all(subDirPromises)).flat()

        const allFiles = new Set([...fileNames, ...extraFiles]);
        const languages: string[] = [];

        if (allFiles.has('package.json')) {
            languages.push('node.js');

            const hasTS = Array.from(allFiles).some(f => f.endsWith('.ts') || f === 'tsconfig.json');
            const hasJS = Array.from(allFiles).some(f => f.endsWith('.js'));

            if (hasTS) languages.push('typescript');
            if (hasJS) languages.push('javascript');
        };
        if (allFiles.has('cargo.toml')) languages.push('rust');

        const fileArray = Array.from(allFiles);

        if (fileArray.some(f => f.endsWith('.html'))) languages.push('html');
        if (fileArray.some(f => f.startsWith('vite.config'))) languages.push('vite');
        if (fileArray.some(f => f.endsWith('.py'))) languages.push('python');

        return {
            id: v4(),
            name,
            path: selected,
            languages
        }

    } catch (err) {
        console.error("Error analizando el proyecto:", err);
        return undefined;
    }
}
export default selectProject