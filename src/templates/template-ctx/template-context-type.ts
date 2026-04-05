//* finished

import { TEMP, TEMPS } from "../../types";

interface templateCtxType {
    loadStore: () => Promise<void>;
    templates: TEMPS;
    addTemplate: (temp: TEMP) => Promise<void>;
    deleteTemplate: (id: string) => Promise<void>;
    editTemplate: (id: string, changes: Partial<Omit<TEMP, 'id'>>) => Promise<void>
}

export default templateCtxType;