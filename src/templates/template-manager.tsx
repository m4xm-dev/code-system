//* finished

import { FileCode } from "lucide-react";
import { useMemo, useCallback } from "react";
import List from "../components/list";
import { useTemplate } from "./template-ctx/template-provider";
import { v4 } from "uuid";
import { TEMP, TEMP_FILE, TEXTS } from "../types";
import TemplateItem from "./template-item";
import withModalLogic from "../components/with-modal-logic";
import NewButton from "../components/new-btn";
import TemplateModal from "./template-modal";

const ButtonWithModal = withModalLogic<TEMP, { texts: TEXTS }>(NewButton, TemplateModal);

const TemplateManager = () => {
    const { templates, addTemplate } = useTemplate();

    // Memoizar datos iniciales para el modal
    const initialData = {
        id: v4(),
        name: "",
        files: [{ id: v4(), name: "", code: "" } as TEMP_FILE]
    }

    // Memoizar props del modal
    const modalProps = useMemo(() => ({
        texts: { title: "New Template", sendButton: 'Finalize' }
    }), []);

    // Callback estable para evitar re-renders innecesarios
    const onSend = useCallback((t: TEMP) => addTemplate(t), [addTemplate]);

    return (
        <div className="space-y-4">
            <ButtonWithModal
                buttonText='New Template'
                modalProps={modalProps}
                data={initialData}
                send={onSend}
            />
            <div className="space-y-3">
                <List list={templates} text="Has no template" Icon={FileCode}>
                    {templates.map(t => (
                        <TemplateItem key={t.id} t={t} />
                    ))}
                </List>
            </div>
        </div>
    );
};

export default TemplateManager;
