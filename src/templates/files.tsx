//* finished
//~ component for the files in a template

import { Dispatch, SetStateAction, useState } from "react";
import { TEMP, TEMP_FILE } from "../types";
import { ChevronLeftCircle, ChevronRightCircle, X } from "lucide-react";
import { v4 } from "uuid";


const FilesComponent = ({ files, setNewTemplate }: { files: TEMP_FILE[], setNewTemplate: Dispatch<SetStateAction<TEMP>> }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Funciones de navegación
    const nextFile = () => currentIndex < files.length - 1 && setCurrentIndex(prev => prev + 1);
    const prevFile = () => currentIndex > 0 && setCurrentIndex(prev => prev - 1);

    const currentFile = files[currentIndex];

    const deleteFile = () => {
        if (files.length === 0) return;

        setNewTemplate(prev => ({
            ...prev,
            files: prev.files.filter((_, index) => index !== currentIndex)
        }));

        if (currentIndex > 0 && currentIndex === files.length - 1) {
            setCurrentIndex(prev => prev - 1);
        }
    }

    const addFile = () => {
        setNewTemplate(prev => ({ ...prev, files: [...files, { id: v4(), name: "", language: "", code: "" }] }))
    }

    const updateFileField = (field: keyof TEMP_FILE, value: string) => {
        setNewTemplate(prev => ({
            ...prev,
            files: prev.files.map((file, index) =>
                index === currentIndex ? { ...file, [field]: value } : file
            )
        }));
    };

    return (
        <div className="border border-[#1e2433] rounded-xl p-4 space-y-3 bg-[#0a0c10]/50">
            <p className="text-sm font-medium text-gray-300">Add file</p>

            {currentFile && (
                <>
                    <div
                        className="flex items-center gap-3 p-3 bg-[#0a0c10] border border-[#1e2433] rounded-xl"
                    >
                        <button onClick={prevFile} disabled={currentIndex === 0} className="p-2 bg-cyan-500/10 rounded-lg transition-all duration-150 hover:bg-cyan-800/10 hover:shadow-md hover:shadow-cyan-400 hover:-translate-x-0.5">
                            <ChevronLeftCircle className="w-5 h-5 text-cyan-400" />
                        </button>

                        <button onClick={nextFile} disabled={currentIndex === files.length - 1} className="p-2 bg-cyan-500/10 rounded-lg transition-all duration-150 hover:bg-cyan-800/10 hover:shadow-md hover:shadow-cyan-400 hover:translate-x-0.5">
                            <ChevronRightCircle className="w-5 h-5 text-cyan-400" />
                        </button>
                        <span className="text-gray-300 flex-1">file: <strong className="px-1.5 py-0.5 bg-cyan-500/20 text-cyan-400">{currentFile.name}</strong> ({currentIndex + 1} / {files.length})</span>

                        <button
                            onClick={deleteFile}
                            className="p-1.5 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <input
                            type="text"
                            value={currentFile.name}
                            onChange={(e) => updateFileField('name', e.target.value)}
                            placeholder="filename"
                            className="px-4 py-2.5 bg-[#0a0c10] border border-[#1e2433] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100 placeholder-gray-600 transition-all"
                        />
                        <input
                            type="text"
                            value={currentFile.language}
                            onChange={(e) => updateFileField('language', e.target.value)}
                            placeholder="language"
                            className="px-4 py-2.5 bg-[#0a0c10] border border-[#1e2433] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100 placeholder-gray-600 transition-all"
                        />
                    </div>
                    <textarea
                        value={currentFile.code}
                        onChange={(e) => updateFileField('code', e.target.value)}
                        placeholder="// code..."
                        rows={6}
                        className="w-full px-4 py-3 bg-[#0a0c10] border border-[#1e2433] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-mono text-sm text-gray-100 placeholder-gray-600 transition-all"
                    />
                </>
            )}
            <button
                onClick={addFile}
                className="w-full px-4 py-2.5 border border-cyan-500/30 text-cyan-400 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all"
            >
                add file
            </button>
        </div>
    )
}

export default FilesComponent