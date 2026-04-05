//* in-process

import { ReactNode, useEffect, useState } from "react";
import TaskContext from "./task-context";
import taskCtxType from "./task-context-type";
import store from "../../utils/store";
import { TASK, TASKS } from "../../types";
import { v4 } from "uuid";

const TaskProvider = ({ children }: { children: ReactNode }) => {
    const [tasks, setTasks] = useState<TASKS>([{ id: v4(), project: "code-system", status: true, text: "contexto"}])

    useEffect(() => {
        loadStore()
    }, []);

    const loadStore = async (): Promise<void> => {
        const saved: TASKS | undefined = await store.get('tasks');
        if (saved) setTasks(saved);
    }

    const update =async (updateList: TASKS) => {
        setTasks(updateList);
        await store.set('tasks', updateList);
        await store.save()
    }

    const addTask = async (t: TASK): Promise<void> => {
        const updatedList = [...tasks, t];

        await update(updatedList);
    }

    const deleteTask = async (id: string): Promise<void> => {
        const updatedList = tasks.filter(t => t.id !== id)

        await update(updatedList)
    }

    const check = async (id: string): Promise<void> => {
        const updatedList = tasks.map(t => 
            t.id === id 
            ? { ...t, status: true } as TASK
            : t
        )
        await update(updatedList)
    }

    const uncheck = async (id: string): Promise<void> => {
        const updatedList = tasks.map(t => 
            t.id === id 
            ? { ...t, status: false } as TASK
            : t
        )
        await update(updatedList)
    }
    
    const values: taskCtxType = {
        loadStore,
        tasks,
        addTask,
        deleteTask,
        check,
        uncheck
    }
    return (<TaskContext.Provider value={values}>{children}</TaskContext.Provider>)
}

export default TaskProvider;