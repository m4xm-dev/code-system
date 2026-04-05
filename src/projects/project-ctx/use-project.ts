//* finished

import { useContext } from "react";
import ProjectContext from "./project-context";

function useProject() {
    const ctx = useContext(ProjectContext)
    if (!ctx) {
        throw new Error("useProject must be used within a ProjectProvider")
    }
    return ctx
}

export default useProject;