//* finished
//~ configuration for the modal that reate templates

import { ComponentType, useState } from "react"
import { TEMP, TEMP_FILE, TEXTS } from "../types"
import { createPortal } from "react-dom"
import MenuModal from "../components/menu-modal"
import useTemplate from "./template-ctx/use-template"

const openNewTemplateModal = (Button: ComponentType<{ template: TEMP, texts: TEXTS, open: () => void }>) => {
    return ((t: TEMP, texts: TEXTS) => {
        const { addTemplate } = useTemplate()
        const [newTemplate, setNewTemplate] = useState<TEMP>(t)
        const [isOpen, setIsOpen] = useState(false);

        const open = () => {
            setNewTemplate(t)
            setIsOpen(true)
        }

        const send = async () => {
            addTemplate(newTemplate)
            setNewTemplate({ id: "", name: "", files: [] as TEMP_FILE[] })
            setIsOpen(false)
        }

        return (
            <>
                <Button
                    template={t}
                    texts={texts}
                    open={open}
                />

                {isOpen && createPortal(
                    <MenuModal t={newTemplate} setT={setNewTemplate} send={send} close={close} texts={texts} />,
                    document.body
                )}
            </>
        );
    })
}

export default openNewTemplateModal