//* finished

import { TEMP, TEXTS } from "../types"
import { X } from "lucide-react"
import FilesComponent from "./files"
import { ModalProps } from "../components/with-modal-logic"


const TemplateModal = ({ data, setData, onSend, onClose, texts }: ModalProps<TEMP, {texts: TEXTS}>) => {

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div
                className="bg-linear-to-b from-[#14181f] to-[#0f1219] border border-[#1e2433] rounded-2xl w-full max-w-2xl p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/50"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-gray-200">{texts.title}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-[#1e2433] rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">Name of the template</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            className="w-full px-4 py-3 bg-[#0a0c10] border border-[#1e2433] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-gray-100 placeholder-gray-600 transition-all"
                        />
                    </div>
                    <FilesComponent files={data.files} setNewTemplate={setData} />
                </div>
                <div className="flex gap-3 pt-2">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-3 border border-[#1e2433] rounded-xl hover:bg-[#1a1f2e] transition-all text-gray-400 hover:text-gray-200"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onSend}
                        disabled={!data.name || data.files.length === 0}
                        className="flex-1 px-4 py-3 bg-linear-to-r from-cyan-500 to-teal-500 text-white rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
                    >
                        {texts.sendButton}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TemplateModal