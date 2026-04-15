//* in-process

import { ReactNode, useEffect, useState } from "react";
import taskCtxType from "./task-context-type";
import store from "../../utils/store";
import { TASK_LIST } from "../../types";
import { v4 } from "uuid";
import { createSmartContext } from "../../utils/create-smart-context";

const [Provider, useTask] = createSmartContext<taskCtxType>()

const TaskProvider = ({ children }: { children: ReactNode }) => {
    const [tasks, setTasks] = useState<TASK_LIST[]>([])

    useEffect(() => {
        loadStore()
    }, []);

    const loadStore = async (): Promise<void> => {
        const saved: TASK_LIST[] | undefined = await store.get('tasks');
        if (saved) setTasks(saved);
    }

    const update = async (updateList: TASK_LIST[]) => {
        setTasks(updateList);
        await store.set('tasks', updateList);
        await store.save()
    }

    const addTaskList = async (tl: TASK_LIST): Promise<void> => {
        const updatedList = [...tasks, tl];

        await update(updatedList);
    }

    const deleteTaskList = async (id: string): Promise<void> => {
        const updatedList = tasks.filter(t => t.id !== id)

        await update(updatedList)
    }

    const addTask = async (id: string): Promise<void> => {
        const updatedList = tasks.map(list => (
            list.id === id ? { ...list, tasks: [...list.tasks, { id: v4(), status: false, text: "" }] } : list
        ))

        await update(updatedList)
    }

    const updateTaskText = async (id: string, text: string): Promise<void> => {
        const updatedList = tasks.map(list => ({
            ...list,
            tasks: list.tasks.map(i => i.id === id ? { ...i, text: text } : i)
        }))

        await update(updatedList)
    }

    const check = async (id: string): Promise<void> => {
        const updatedList = tasks.map(list => ({
            ...list,
            tasks: list.tasks.map(t =>
                t.id === id ? { ...t, status: true } : t
            )
        }));
        await update(updatedList)
    }

    const uncheck = async (id: string): Promise<void> => {
        const updatedList = tasks.map(list => ({
            ...list,
            tasks: list.tasks.map(t =>
                t.id === id ? { ...t, status: false } : t
            )
        }));
        await update(updatedList)
    }

    const values: taskCtxType = {
        loadStore,
        tasks,
        addTaskList,
        deleteTaskList,
        addTask,
        updateTaskText,
        check,
        uncheck
    }
    return (<Provider value={values}>{children}</Provider>)
}

export default TaskProvider;
export { useTask }