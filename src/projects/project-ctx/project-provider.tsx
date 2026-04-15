//* finished

import { ReactNode, useEffect, useState } from "react";
import ProjectContext from "./project-context";
import projectCtxType from "./project-context-type";
import { PROJ, PROJS } from "../../types";
import store from "../../utils/store";
import { createSmartContext } from "../../utils/create-smart-context";

const [Provider, useProject] = createSmartContext<projectCtxType>()

const ProjectProvider = ({ children }: { children: ReactNode }) => {
    const [projects, setProjects] = useState<PROJS>([])

    useEffect(() => {
        loadStore()
    }, []);

    const loadStore = async (): Promise<void> => {
        const saved: PROJS | undefined = await store.get('projects');
        if (saved) setProjects(saved);
    }

    const update = async (updatedList: PROJS): Promise<void> => {
        setProjects(updatedList)
        await store.set('projects', updatedList);
        await store.save()
    }

    const addProject = async (p: PROJ): Promise<void> => {
        const updatedList: PROJS = [...projects, p]

        await update(updatedList)
    }

    const deleteProject = async (id: string): Promise<void> => {
        const updatedList = projects.filter(p => p.id !== id)

        await update(updatedList)
    }

    const values: projectCtxType = {
        loadStore,
        projects,
        addProject,
        deleteProject,
    }
    return (
        <Provider value={values}>{children}</Provider>
    )
}

export default ProjectProvider;
export { useProject }