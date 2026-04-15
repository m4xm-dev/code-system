//* in-process

import { ReactNode, useEffect, useState } from "react";
import templateCtxType from "./template-context-type";
import store from "../../utils/store";
import { TEMP, TEMPS } from "../../types";
import { createSmartContext } from "../../utils/create-smart-context";

const [Provider, useTemplate] = createSmartContext<templateCtxType>()

const TemplateProvider = ({ children }: { children: ReactNode }) => {
    const [templates, setTemplates] = useState<TEMPS>([])

    useEffect(() => {
        loadStore()
    }, []);

    const loadStore = async (): Promise<void> => {
        const saved: TEMPS | undefined = await store.get('templates');
        if (saved) setTemplates(saved);
    }

    const update = async (updatedList: TEMPS): Promise<void> => {
        setTemplates(updatedList)
        await store.set('templates', updatedList);
        await store.save();
    }

    const addTemplate = async (t: TEMP): Promise<void> => {
        const updatedList = [...templates, t];

        await update(updatedList);
    }

    const deleteTemplate = async (id: string): Promise<void> => {
        const updatedList = templates.filter(t => t.id !== id)

        await update(updatedList);
    }

    const editTemplate = async (id: string, changes: Partial<Omit<TEMP, 'id'>>): Promise<void> => {
        const updatedList = templates.map(t =>
            t.id === id
                ? { ...t, ...changes }
                : t
        )

        await update(updatedList)
    }

    const values: templateCtxType = {
        loadStore,
        templates,
        addTemplate,
        deleteTemplate,
        editTemplate
    }

    return (
        <Provider value={values}>{children}</Provider>
    )
}

export default TemplateProvider;
export { useTemplate }