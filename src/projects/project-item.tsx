//* in-process

import { ChevronDown, ChevronRight, ExternalLink, FolderOpen, Trash2 } from "lucide-react";
import { PROJ } from "../types";
import { useProject } from "./project-ctx/project-provider";
import confirmationToast from "../components/confirmation-toast";

interface ProjectTypes {
    proj: PROJ
    expanded: boolean
    toggleExpand: (id: string) => void
}

const ProjectItem = ({ proj, expanded, toggleExpand }: ProjectTypes) => {
    const { deleteProject } = useProject()

    const onDelete = async () => {
        const response = await confirmationToast('¿quieres eliminar este proyecto?')

        if (response) {
            deleteProject(proj.id)
        }
    }

    return (
        <div key={proj.id} className="bg-[#161922] border border-gray-800 rounded-xl overflow-hidden">
            <div
                className="flex items-center gap-3 p-4 cursor-pointer hover:bg-[#1e2130] transition-colors"
                onClick={() => toggleExpand(proj.id)}
            >
                <div
                    className="p-2 text-gray-500 hover:text-orange-400 transition-colors"
                >
                    {expanded ? (
                        <ChevronDown className="w-5 h-5 " />
                    ) : (
                        <ChevronRight className="w-5 h-5 " />
                    )}
                </div>
                <FolderOpen className="w-5 h-5 text-cyan-500" />
                <div className="flex-1">
                    <h3 className="font-medium">{proj.name}</h3>
                    <p className="text-sm text-gray-500">{proj.path}</p>
                </div>
                <button
                    onClick={(e) => {
                        onDelete()
                        e.stopPropagation()
                    }}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>

            {expanded && (
                <div className="px-4 pb-4 pt-0 border-t border-gray-800">
                    <p className="text-sm text-gray-500 mb-2 mt-3">Lenguajes:</p>
                    <div className="flex flex-wrap gap-2">
                        {proj.languages.length === 0 ? (
                            <span className="text-sm text-gray-500">Sin lenguajes definidos</span>
                        ) : (
                            proj.languages.map((lang) => (
                                <span
                                    key={lang}
                                    className="px-3 pd-1 pt-1.5 text-sm bg-cyan-400/10 text-cyan-500 rounded-lg"
                                >
                                    {lang}
                                </span>
                            ))
                        )}
                        <button className="ml-auto flex items-center gap-2 px-4 py-1.5 text-sm bg-cyan-500 text-gray-950 rounded-lg hover:bg-cyan-400 transition-colors font-medium group">
                            <span>Abrir</span>

                            <ExternalLink
                                size={16}
                                className="group-hover:translate-x-0.5 transition-transform"
                                strokeWidth={2}
                            />
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ProjectItem;