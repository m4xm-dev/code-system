//* finished

import { Dispatch, SetStateAction } from "react"
import { TEMP, TEXTS } from "../types"
import { X } from "lucide-react"
import FilesComponent from "../templates/files"

interface menuModalProps {
    t: TEMP
    setT: Dispatch<SetStateAction<TEMP>>
    send: () => void
    close: () => void
    texts: TEXTS
}

const MenuModal = ({ t, setT, send, close, texts }: menuModalProps) => {

    return (
        <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={close}
        >
            <div
                className="bg-linear-to-b from-[#14181f] to-[#0f1219] border border-[#1e2433] rounded-2xl w-full max-w-2xl p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/50"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-gray-200">{texts.title}</h2>
                    <button
                        onClick={close}
                        className="p-2 hover:bg-[#1e2433] rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">Nombre de la plantilla</label>
                        <input
                            type="text"
                            value={t.name}
                            onChange={(e) => setT({ ...t, name: e.target.value })}
                            className="w-full px-4 py-3 bg-[#0a0c10] border border-[#1e2433] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-gray-100 placeholder-gray-600 transition-all"
                        />
                    </div>

                    <FilesComponent files={t.files} setNewTemplate={setT} />
                </div>

                <label className="block text-sm font-medium mb-2 text-gray-300">Archivos agregados</label>

                <div className="flex gap-3 pt-2">
                    <button
                        onClick={close}
                        className="flex-1 px-4 py-3 border border-[#1e2433] rounded-xl hover:bg-[#1a1f2e] transition-all text-gray-400 hover:text-gray-200"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={send}
                        disabled={!t.name || t.files.length === 0}
                        className="flex-1 px-4 py-3 bg-linear-to-r from-cyan-500 to-teal-500 text-white rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
                    >
                        {texts.sendButton}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MenuModal