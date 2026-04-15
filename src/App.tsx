//* in-process

import { useState, useCallback, memo, ReactNode } from "react";
import ProjectManager from "./projects/project-manager";
import TemplateManager from "./templates/template-manager";
import { Code2, FolderOpen, CheckSquare, Terminal, FileCode } from "lucide-react";
import TabBtn from "./components/tab-btn";
import Example from "./examples/example";
import TaskManager from "./tasks/task-manager";
import CommandManager from "./commands/command-manager";

const TABS = [
  { id: "PROJECTS", text: "Project Manager", Icon: FolderOpen },
  { id: "TEMPLATES", text: "Template Manager", Icon: Code2 },
  { id: "TASKS", text: "Task Manager", Icon: CheckSquare },
  { id: "COMMANDS", text: "Command Manager", Icon: Terminal },
  { id: "EX", text: "example", Icon: FileCode }
];
const TabPanel = memo(function TabPanel({ isActive, children }: { isActive: boolean, children: ReactNode }) {
  return (
    <div style={{ display: isActive ? "block" : "none" }}>
      {children}
    </div>
  );
});

function App() {
  const [screen, setScreen] = useState("PROJECTS");

  const handleTabClick = useCallback((tabId: string) => {
    setScreen(tabId);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f1117] text-gray-100">
      <header className="border-b border-gray-800 bg-[#161922]">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <Code2 className="w-8 h-8 text-cyan-500" />
            <h1 className="text-2xl font-bold">DevVault</h1>
          </div>
          <p className="text-gray-400 mt-1">Manage your projects and code templates</p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 pt-6">
        <div className="flex gap-2 border-b border-gray-800">
          {TABS.map((tab) => (
            <TabBtn
              key={tab.id}
              Icon={tab.Icon}
              text={tab.text}
              func={handleTabClick}
              activeTab={screen}
              thisTab={tab.id}
              tabId={tab.id}
            />
          ))}
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-6">
        <TabPanel isActive={screen === "PROJECTS"}>
          <ProjectManager />
        </TabPanel>
        <TabPanel isActive={screen === "TEMPLATES"}>
          <TemplateManager />
        </TabPanel>
        <TabPanel isActive={screen === "TASKS"}>
          <TaskManager />
        </TabPanel>
        <TabPanel isActive={screen === "COMMANDS"}>
          <CommandManager />
        </TabPanel>
        <TabPanel isActive={screen === "EX"}>
          <Example />
        </TabPanel>
      </main>
    </div>
  );
}

export default App;
