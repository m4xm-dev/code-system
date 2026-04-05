//* finished
//~ button to open the modal menu to edit a template

import openNewTemplateModal from "./open-new-template-modal";
import NewBtn from "../components/new-btn";


interface btnNewTemplateProps {
    open: () => void;
}

const buttonNewTemplate = openNewTemplateModal(({ open }: btnNewTemplateProps) => {
    return (
        <NewBtn text="Nueva Plantilla" func={open}/>
    )
})

export default buttonNewTemplate