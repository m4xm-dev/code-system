//* finished

import { PROJ, PROJS } from "../../types";

interface projectCtxType {
    loadStore: () => Promise<void>;
    projects: PROJS;
    addProject: (proj: PROJ) => Promise<void>;
    deleteProject: (id: string) => Promise<void>;
}

export default projectCtxType;