"use client";

import { useState } from "react";
import {
  ProjectStatusConfig,
  TaskStatusConfig,
  ProjectStatusValue,
  TaskStatusValue,
} from "../../lib/status";

interface FiltersProps {
  onFilterChange: (filters: {
    projectStatus: ProjectStatusValue | "";
    taskStatus: TaskStatusValue | "";
  }) => void;
}

export default function Filters({ onFilterChange }: FiltersProps) {
  const [projectStatus, setProjectStatus] = useState<ProjectStatusValue | "">(
    "",
  );
  const [taskStatus, setTaskStatus] = useState<TaskStatusValue | "">("");

  const handleChange = () => {
    onFilterChange({ projectStatus, taskStatus });
  };

  return (
    <div className="bg-gray-100 p-4 flex gap-4 text-black">
      <div>
        <label className="block text-sm font-medium">Status do Projeto</label>
        <select
          value={projectStatus}
          onChange={(e) => {
            const value = e.target.value as ProjectStatusValue | "";
            setProjectStatus(value);
            onFilterChange({ projectStatus: value, taskStatus });
          }}
          className="mt-1 block w-full p-2 border border-gray-300 rounded"
        >
          <option value="">Todos</option>
          {Object.values(ProjectStatusConfig).map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Status da Tarefa</label>
        <select
          value={taskStatus}
          onChange={(e) => {
            const value = e.target.value as TaskStatusValue | "";
            setTaskStatus(value);
            onFilterChange({ projectStatus, taskStatus: value });
          }}
          className="mt-1 block w-full p-2 border border-gray-300 rounded"
        >
          <option value="">Todos</option>
          {Object.values(TaskStatusConfig).map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
