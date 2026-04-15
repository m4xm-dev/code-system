//* in-process

import { TASK_LIST } from "../../types";

interface taskCtxType {
    loadStore: () => Promise<void>;
    tasks: TASK_LIST[];
    addTaskList: (tl: TASK_LIST) => Promise<void>;
    deleteTaskList: (id: string) => Promise<void>;
    addTask: (id: string) => Promise<void>
    updateTaskText: (id: string, text: string) => Promise<void>;
    check: (id: string) => Promise<void>;
    uncheck: (id: string) => Promise<void>;
}

export default taskCtxType;