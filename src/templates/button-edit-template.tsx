//* finished
//~ button to open the modal menu to create a template

import { Pen } from "lucide-react";
import openEditTemplateModal from "./open-edit-template-modal"


interface btnEditTemplateProps {
    open: () => void;
}

const buttonEditTemplate = openEditTemplateModal(({ open }: btnEditTemplateProps) => {
    return (
        <button
            onClick={(e) => {
                open()
                e.stopPropagation()
            }}
            className="p-2 text-gray-500 hover:text-orange-400 hover:bg-orange-400/10 rounded-lg transition-colors"
        >
            <Pen className="w-4 h-4" />
        </button>
    )
})

export default buttonEditTemplate