//* in-process

import { Layers, Plus, Trash2, X } from "lucide-react";
import { TASK, TASK_LIST } from "../types";
import { useTask } from "./task-ctx/task-provider";
import { FormEvent, useCallback, useEffect, useRef, useState, MouseEvent } from "react";
import confirmationToast from "../components/confirmation-toast";


const TaskItem = ({ taskList }: { taskList: TASK_LIST }) => {
    const { deleteTaskList, addTask } = useTask()

    const onDelete = useCallback(async (e: MouseEvent) => {
        e.stopPropagation();
        const response = await confirmationToast('¿quieres eliminar esta plantilla?');
        if (response) {
            deleteTaskList(taskList.id);
        }
    }, [deleteTaskList, taskList.id]);
    return (
        <div className="flex flex-col h-full grow basis-52 max-w-md mx-auto my-4 bg-zinc-950 border border-zinc-900 rounded-xl p-4 shadow-2xl font-sans">
            {/* Header del Grupo */}
            <div className="flex items-center gap-3 mb-4 px-2">
                <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-800 shadow-inner">
                    <Layers size={18} className="text-cyan-500" />
                </div>
                <h3 className="text-zinc-100 font-bold tracking-tight text-sm uppercase">
                    {taskList.name}
                </h3>
            </div>

            {/* Contenedor de Sub-items */}
            <div className="space-y-2">
                {taskList.tasks.map(sub => (
                    <SubItem
                        key={sub.id}
                        t={sub}
                    />
                ))}

            </div>
            <div className="relative gap-1 mt-4 flex items-center group">
                <div
                    onClick={() => addTask(taskList.id)}
                    className="flex items-center justify-center w-1/2 p-2 text-gray-500 hover:text-green-400 hover:bg-green-400/10 rounded-lg transition-all duration-200 group/item"
                >
                    <Plus />
                </div>

                <div
                    onClick={onDelete}
                    className="flex items-center justify-center w-1/2 p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all duration-200 group/item">
                    <Trash2 />
                </div>
            </div>
        </div>
    )
}

const SubItem = ({ t }: { t: TASK }) => {
    const { check, uncheck, updateTaskText } = useTask()

    const [isEditing, setIsEditing] = useState(false);
    const [tempText, setTempText] = useState(t.text);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setTempText(t.text);
    }, [t.text]);

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [isEditing]);

    const handleSubmit = (e?: FormEvent) => {
        e?.preventDefault();
        if (tempText.trim() !== "") {
            updateTaskText(t.id, tempText);
            setIsEditing(false);
            setTempText(t.text);
        } else {
            setTempText(t.text); // Reset si está vacío
            setIsEditing(false);
        }
    };

    return (
        <div className="relative ml-6 mt-1 flex items-center group">
            <div className="absolute -left-3 top-0 bottom-1/2 w-3 border-l border-b border-zinc-800 rounded-bl-lg"></div>

            <div
                onDoubleClick={() => !isEditing && setIsEditing(true)}
                className="flex items-center justify-between w-full p-2 pl-4 hover:bg-zinc-900/40 rounded-lg transition-all duration-200 group/item">
                {isEditing ? (
                    <form onSubmit={handleSubmit} className="grow mr-4">
                        <input
                            ref={inputRef}
                            type="text"
                            value={tempText}
                            onChange={(e) => setTempText(e.target.value)}
                            onBlur={handleSubmit}
                            className="w-full bg-zinc-800 text-sm text-zinc-100 px-2 py-0.5 rounded border border-cyan-500/50 outline-none focus:border-cyan-500"
                        />
                    </form>
                ) : (
                    <span
                        className="text-sm text-zinc-400 group-hover/item:text-zinc-200 transition-colors italic cursor-text grow mr-4"
                    >
                        {t.text || <span className="text-zinc-700 not-italic">(vacío)</span>}
                    </span>
                )}

                <label className="relative flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        defaultChecked={t.status}
                        onChange={(e) => {
                            if (e.target.checked) {
                                check(t.id);
                            } else {
                                uncheck(t.id);
                            }
                        }}
                        className="peer sr-only"
                    />
                    <div className="w-5 h-5 border border-zinc-700 rounded-md bg-zinc-950 peer-checked:bg-cyan-500/10 peer-checked:border-cyan-500 transition-all flex items-center justify-center">
                        <X className={`w-4 h-4 rounded-sm opacity-0 transition-opacity ${t.status ? 'opacity-100 shadow-[0_0_8px_rgba(6,182,212,0.6)]' : 'peer-checked:opacity-100'}`} />
                    </div>
                </label>
            </div>
        </div>
    )
}

export default TaskItem;