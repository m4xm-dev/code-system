//* finished

import { ChevronRight, Minus, Plus, File, Trash2, Check, Copy } from "lucide-react";
import { useState, useCallback, memo, MouseEvent } from "react";
import Code from "../components/code";
import EditButton from "../components/edit-button";
import { TEMP, TEMP_FILE, TEXTS } from "../types";
import { useTemplate } from "./template-ctx/template-provider";
import confirmationToast from "../components/confirmation-toast";
import withModalLogic from "../components/with-modal-logic";
import TemplateModal from "./template-modal";

const ButtonWithModal = withModalLogic<TEMP, { texts: TEXTS }>(EditButton, TemplateModal);

const EDIT_MODAL_PROPS = { texts: { title: "Edit Template", sendButton: "Finalize" } };

interface TemplateItemProps {
    t: TEMP;
}

const TemplateItem = memo(({ t }: TemplateItemProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const { deleteTemplate, editTemplate } = useTemplate();

    const toggleOpen = useCallback(() => setIsOpen(prev => !prev), []);

    const onDelete = useCallback(async (e: MouseEvent) => {
        e.stopPropagation();
        const response = await confirmationToast('¿quieres eliminar esta plantilla?');
        if (response) {
            deleteTemplate(t.id);
        }
    }, [deleteTemplate, t.id]);

    const updateTemplate = useCallback(async (template: TEMP) => {
        await editTemplate(template.id, { name: template.name, files: template.files });
    }, [editTemplate]);

    return (
        <div className="bg-[#161922] border border-gray-800 rounded-xl overflow-hidden">
            <div className="flex items-center gap-3 p-4 cursor-pointer bg-[#1e2130] transition-colors">
                <button
                    onClick={toggleOpen}
                    className={`px-2 py-1.5 rounded text-xs font-semibold tracking-wide transition-all ${isOpen
                        ? 'bg-zinc-700 text-zinc-400 hover:bg-zinc-900 border border-zinc-700'
                        : 'bg-zinc-400 text-zinc-950 hover:bg-zinc-300 active:scale-95'
                        }`}
                >
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </button>

                <div className="flex-1">
                    <h3 className="font-medium">{t.name}</h3>
                    <p className="text-sm text-gray-500">{t.files.length} archivo(s)</p>
                </div>

                <ButtonWithModal
                    modalProps={EDIT_MODAL_PROPS}
                    data={t}
                    send={updateTemplate}
                />

                <button
                    onClick={onDelete}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>

            <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                    <div className="p-2 pb-4 border-t border-zinc-900">
                        {t.files.map(file => (
                            <FileItem key={file.id} f={file} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
});

TemplateItem.displayName = 'TemplateItem';

interface FileItemProps {
    f: TEMP_FILE;
}

const FileItem = memo(({ f }: FileItemProps) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [copied, setCopied] = useState(false);

    const toggleExpanded = useCallback(() => setIsExpanded(prev => !prev), []);

    const copyCode = useCallback(() => {
        navigator.clipboard.writeText(f.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [f.code]);

    return (
        <div className="ml-4 border-l border-zinc-800">
            <button
                onClick={toggleExpanded}
                className="flex items-center gap-3 w-full p-2 hover:bg-zinc-900/50 transition-colors group rounded-r-md"
            >
                <div className={`transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}>
                    <ChevronRight size={14} className="text-zinc-500 group-hover:text-zinc-300" />
                </div>
                <File size={15} className="text-zinc-500" />
                <span className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors font-medium">
                    {f.name}
                </span>
                <span className="text-xs px-2 py-0.5 bg-cyan-400/10 text-cyan-400 rounded">
                    {f.language}
                </span>
            </button>

            <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="ml-8 my-2 p-3 bg-black/40 border border-zinc-800/50 rounded-md shadow-inner">
                        <button
                            className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors pb-2"
                            onClick={copyCode}
                        >
                            {copied ? (
                                <>
                                    <Check className="w-3 h-3" />
                                    Copiado
                                </>
                            ) : (
                                <>
                                    <Copy className="w-3 h-3" />
                                    Copiar
                                </>
                            )}
                        </button>
                        <Code text={f.code} />
                    </div>
                </div>
            </div>
        </div>
    );
});

FileItem.displayName = 'FileItem';

export default TemplateItem;
