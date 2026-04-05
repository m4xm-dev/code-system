//* finished

import { createContext } from "react";
import taskCtxType from "./task-context-type";


const TaskContext = createContext<null | taskCtxType>(null);

export default TaskContext;