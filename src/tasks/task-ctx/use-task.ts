//* finished

import { useContext } from "react";
import TaskContext from "./task-context";

function useTask() {
    const ctx = useContext(TaskContext)
    if (!ctx) {
        throw new Error("useTask must be used within a TaskProvider")
    }
    return ctx
}

export default useTask;