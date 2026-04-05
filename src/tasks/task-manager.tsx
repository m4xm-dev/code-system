import useTask from "./task-ctx/use-task";


const TaskManager = () => {
    const { tasks } = useTask()

    return (
        <div>
            {tasks.map(t => (
                <div key={t.id}>
                    <span>{t.status}</span>
                    <h1>{t.text}</h1>
                </div>
            ))}
        </div>
    )
}

export default TaskManager;