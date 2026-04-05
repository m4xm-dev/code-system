//* finished

import { useContext } from "react";
import TemplateContext from "./template-context";

function useTemplate() {
    const ctx = useContext(TemplateContext)
    if (!ctx) {
        throw new Error('useTemplate must be used within a TemplateProvider')
    }
    return ctx
}

export default useTemplate

