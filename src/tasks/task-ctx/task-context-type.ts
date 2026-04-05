//* in-process

import { TASK, TASKS } from "../../types";

interface taskCtxType {
    loadStore: () => Promise<void>;
    tasks: TASKS;
    addTask: (t: TASK) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
    check: (id: string) => Promise<void>;
    uncheck: (id: string) => Promise<void>;
}

export default taskCtxType;