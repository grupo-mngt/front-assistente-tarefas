"use client";

import { useState } from "react";
import { Project, Task } from "../../lib/types";
import { getStatusConfig } from "../../lib/status";

interface ProjectAccordionProps {
  project: Project;
  tasks: Task[];
}

export default function ProjectAccordion({
  project,
  tasks,
}: ProjectAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getStatusColor = (status: string) => {
    return getStatusConfig(status).colorClass;
  };

  return (
    <div className="border border-gray-300 rounded mb-4">
      <div
        className="p-4 cursor-pointer bg-gray-50 hover:bg-gray-100 flex justify-between items-center text-black"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-3 h-3 rounded-full ${getStatusColor(project.status)}`}
          ></div>
          <h3 className="text-lg font-semibold">{project.name}</h3>
          <p className="text-sm text-gray-600">{project.description}</p>
          <p className="text-sm">Dono: {project.owner || "Não informado"}</p>
        </div>
        <span>{isOpen ? "▲" : "▼"}</span>
      </div>
      {isOpen && (
        <div className="p-4 bg-white text-black">
          <h4 className="text-md font-medium mb-2">Tarefas:</h4>
          {tasks.length === 0 ? (
            <p>Nenhuma tarefa encontrada.</p>
          ) : (
            <ul className="space-y-2">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="border border-gray-200 p-2 rounded flex items-center gap-4"
                >
                  <div
                    className={`w-3 h-3 rounded-full ${getStatusColor(task.status)}`}
                  ></div>
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="text-sm text-gray-600">{task.description}</p>
                    <p className="text-sm">
                      Responsável: {task.responsible || "Não informado"}
                    </p>
                    <p className="text-sm">
                      Prazo:{" "}
                      {task.due_date
                        ? new Date(task.due_date).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
