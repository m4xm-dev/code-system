//* in-process

import { v4 } from "uuid";
import NewButton from "../components/new-btn";
import withModalLogic from "../components/with-modal-logic";
import { TASK_LIST, TASKS } from "../types";
import { useTask } from "./task-ctx/task-provider";
import TaskItem from "./task-item";
import TaskModal from "./task-modal"
import { useCallback } from "react";


const ButtonWithModal = withModalLogic<TASK_LIST>(NewButton, TaskModal)

const TaskManager = () => {
    const { tasks, addTaskList } = useTask()


    const initialData = {
        id: v4(),
        name: "",
        tasks: [] as TASKS
    }

    const onSend = useCallback((t: TASK_LIST) => addTaskList(t), [addTaskList]);

    return (
        <div>
            <ButtonWithModal
                buttonText="New Task"
                data={initialData}
                send={onSend}

            />
            <div className="flex flex-wrap gap-2">
                {tasks.map(list => (
                    <TaskItem key={list.id} taskList={list} />
                ))}
            </div>
        </div>
    )
}

export default TaskManager;