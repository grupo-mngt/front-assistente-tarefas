"use client";

import { useEffect, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProjectAccordion from "./components/ProjectAccordion";
import { fetchProjects, fetchTasks } from "../lib/api";
import { Project, Task } from "../lib/types";
import { ProjectStatusValue, TaskStatusValue } from "../lib/status";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [projectData, taskData] = await Promise.all([
          fetchProjects(),
          fetchTasks(),
        ]);

        setProjects(projectData);
        setTasks(taskData);
        setFilteredProjects(projectData);
      } catch (error) {
        console.error("Falha ao carregar dados do Supabase:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleFilterChange = (filters: {
    projectStatus: ProjectStatusValue | "";
    taskStatus: TaskStatusValue | "";
  }) => {
    let filtered = projects;

    if (filters.projectStatus) {
      filtered = filtered.filter((p) => p.status === filters.projectStatus);
    }

    if (filters.taskStatus) {
      const projectIdsWithTasks = tasks
        .filter((t) => t.status === filters.taskStatus)
        .map((t) => t.project_id);
      filtered = filtered.filter((p) => projectIdsWithTasks.includes(p.id));
    }

    setFilteredProjects(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Filters onFilterChange={handleFilterChange} />
      <main className="p-4">
        {loading ? (
          <p className="text-center text-gray-500">Carregando dados...</p>
        ) : filteredProjects.length === 0 ? (
          <p className="text-center text-gray-500">
            Nenhum projeto encontrado.
          </p>
        ) : (
          filteredProjects.map((project) => {
            const projectTasks = tasks.filter(
              (t) => t.project_id === project.id,
            );
            return (
              <ProjectAccordion
                key={project.id}
                project={project}
                tasks={projectTasks}
              />
            );
          })
        )}
      </main>
    </div>
  );
}
