//* in-process
import { useProject } from './project-ctx/project-provider';
import selectProject from '../utils/select-project';
import NewBtn from '../components/new-btn';
import List from '../components/list';
import { FolderOpen } from 'lucide-react';
import ProjectItem from './project-item';
import { useCallback, useState } from 'react';


function ProjectManager() {
    const { addProject, projects } = useProject()
    const [expandedProject, setExpandedProjects] = useState<Set<string>>(new Set())

    const newProj = async () => {
        const proj = await selectProject();
        if (proj) {
            addProject(proj)
        }
    }

    const toggleProjectExpand = useCallback((id: string) => {
        setExpandedProjects((prev) => {
            const next = new Set(prev);
            if (!next.delete(id)) {
                next.add(id);
            }
            return next;
        });
    }, []);

    return (
        <div className="space-y-4">
            <NewBtn text='New Project' onOpen={newProj} />

            <div className="space-y-3">
                <List list={projects} text='No hay proyectos' Icon={FolderOpen} >
                    {projects.map(p => <ProjectItem
                        key={p.id}
                        proj={p}
                        expanded={expandedProject.has(p.id)}
                        toggleExpand={toggleProjectExpand}
                    />)}
                </List>
            </div>
        </div>
    );
}

export default ProjectManager;