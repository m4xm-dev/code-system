//* in-process
//~ needs tailwind styles
import { useState } from "react";
import { useProject } from "./project-ctx/project-provider";
import openInVSCode from "../utils/open-code";

const Projects = () => {
    const { deleteProject, projects } = useProject()
    const [open, setOpen] = useState<boolean>(false)

    return (
        <div >
            {projects.map((proj, index) => (
                <div key={index}>
                    <button onClick={() => deleteProject(proj.name)}>x</button>
                    <div>
                        <strong>{proj.name}</strong>
                        <p >{proj.path}</p>
                        <p className="p-3 rounded-2xl bg-amber-400" onClick={() => setOpen(!open)}>lenguajes</p>
                        {
                            open && proj.languages.map(p => (<p key={proj.name + p}>{p}</p>))
                        }
                    </div>
                    <button onClick={() => openInVSCode(proj.path)}>Abrir en VS Code</button>
                </div>
            ))}
        </div>
    );
}

export default Projects;