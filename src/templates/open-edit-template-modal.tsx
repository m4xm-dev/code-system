//* finished
//~ configuration for the modal that edits templates

import { ComponentType, useState } from "react"
import { createPortal } from "react-dom";
import { TEMP, TEMP_FILE, TEXTS } from "../types";
import MenuModal from "../components/menu-modal";
import useTemplate from "./template-ctx/use-template";


const openEditTemplateModal = (Button: ComponentType<{ template: TEMP, texts: TEXTS, open: () => void }>) => {
    return (t: TEMP, texts: TEXTS) => {
        const [isOpen, setIsOpen] = useState(false);
        const [editingTemplate, setEditingTemplate] = useState<TEMP>(t)
        const { editTemplate } = useTemplate()

        const open = () => {
            setEditingTemplate(t)
            setIsOpen(true)
        }

        const send = async () => {
            await editTemplate(t.id, { name: editingTemplate.name, files: editingTemplate.files})
            setEditingTemplate({ id: "", name: "", files: [] as TEMP_FILE[] })
            setIsOpen(false)
        }
        const close = () => {
            setEditingTemplate({ id: "", name: "", files: [] as TEMP_FILE[] })
            setIsOpen(false);
        }

        return (
            <>
                <Button
                    template={t}
                    texts={texts}
                    open={open}
                />

                {isOpen && createPortal(
                    <MenuModal t={editingTemplate} setT={setEditingTemplate} send={send} close={close} texts={texts} />,
                    document.body
                )}
            </>
        );
    };
}

export default openEditTemplateModal