//* finished

import { createContext } from "react";
import projectCtxType from "./project-context-type";


const ProjectContext = createContext<null | projectCtxType>(null);

export default ProjectContext;