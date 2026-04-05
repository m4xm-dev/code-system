//* functional

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ProjectProvider from "./projects/project-ctx/project-provider";
import TemplateProvider from "./templates/template-ctx/template-provider";
import "./App.css"
import { ToastContainer } from "react-toastify";
import TaskProvider from "./tasks/task-ctx/task-provider";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ToastContainer />
    <ProjectProvider>
      <TemplateProvider>
        <TaskProvider>
          <App />
        </TaskProvider>
      </TemplateProvider>
    </ProjectProvider>
  </React.StrictMode>,
);
