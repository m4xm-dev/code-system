//* finished

import { FileCode } from "lucide-react";
import { useState } from "react";
import List from "../components/list";
import useTemplate from "./template-ctx/use-template";
import buttonNewTemplate from "./button-new-template";
import { v4 } from "uuid";
import { TEMP_FILE } from "../types";
import TemplateItem from "./template-item";

const TemplateManager = () => {
    const { templates } = useTemplate()
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const copyCode = (code: string, id: string) => {
        navigator.clipboard.writeText(code)
        setCopiedId(id)
        setTimeout(() => setCopiedId(null), 2000)
    }

    return (
        <div className="space-y-4">
            {buttonNewTemplate({ id: v4(), name: "", files: [{ id: v4(), name: "", code: "" }] as TEMP_FILE[] }, { title: "nueva plantilla", sendButton: 'finalizar' })}
            <div className="space-y-3">
                <List list={templates} text="No hay plantillas" Icon={FileCode}>
                    {templates.map(t =>
                        <TemplateItem
                            t={t}
                            copied={copiedId === t.id}
                            copy={copyCode}
                        />
                    )}
                </List>
            </div>
        </div>
    )
}

export default TemplateManager;