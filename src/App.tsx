//* in-process

import { useState } from "react";
import ProjectManager from "./projects/project-manager";
import TemplateManager from "./templates/template-manager";
import { Code2, FileCode, FolderOpen } from "lucide-react";
import TabBtn from "./components/tab-btn";
import Example from "./examples/example";
import TaskManager from "./tasks/task-manager";

function App() {
  const [screen, setScreen] = useState<string>("TASKS")

  return (
    <div className="min-h-screen bg-[#0f1117] text-gray-100">
      <header className="border-b border-gray-800 bg-[#161922]">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <Code2 className="w-8 h-8 text-cyan-500" />
            <h1 className="text-2xl font-bold">DevVault</h1>
          </div>
          <p className="text-gray-400 mt-1">Gestiona tus proyectos y plantillas de codigo</p>
        </div>
      </header>


      <div className="max-w-5xl mx-auto px-6 pt-6">
        <div className="flex gap-2 border-b border-gray-800">
          <TabBtn func={() => setScreen('PROJECTS')} text="Project Manager" Icon={FolderOpen} activeTab={screen} thisTab="PROJECTS" />
          <TabBtn func={() => setScreen('TEMPLATES')} text="Template Manager" Icon={FileCode} activeTab={screen} thisTab="TEMPLATES" />
          <TabBtn func={() => setScreen('TASKS')} text="Task Manager" Icon={FileCode} activeTab={screen} thisTab="TASKS" />
          <TabBtn func={() => setScreen('EX')} text="example" Icon={FileCode} activeTab={screen} thisTab="EX" />
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-6">
        {(() => {
          switch (screen) {
            case "PROJECTS":
              return <ProjectManager />;
            case "TEMPLATES":
              return <TemplateManager />;
            case "TASKS":
              return <TaskManager />;
            case "EX":
              return <Example />;
            default:
              return null;
          }
        })()}
      </main>
    </div>
  );
}

export default App;