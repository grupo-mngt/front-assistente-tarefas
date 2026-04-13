"use client";

import { useEffect, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProjectAccordion from "./components/ProjectAccordion";
import { fetchProjects, fetchTasks } from "../lib/api";
import { Project, Task } from "../lib/types";
import { ProjectStatusValue, TaskStatusValue } from "../lib/status";

const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    async function verifyAuth() {
      try {
        const response = await fetch("/api/auth/verify");
        if (response.ok) {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error("Erro ao verificar autenticação:", error);
      } finally {
        setAuthChecked(true);
      }
    }

    verifyAuth();
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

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
  }, [isLoggedIn]);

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

  const handleLogin = async () => {
    setLoginError("");

    if (!email.trim() || !password.trim()) {
      setLoginError("E-mail e senha são obrigatórios.");
      return;
    }

    if (!validateEmail(email)) {
      setLoginError("Informe um e-mail válido.");
      return;
    }

    setLoginLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: email.trim(), password: password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setLoginError(
          data?.error ||
            "E-mail ou senha não encontrados. Entre em contato com o administrador do sistema",
        );
        return;
      }

      setIsLoggedIn(true);
    } catch (error) {
      console.error("Erro ao autenticar:", error);
      setLoginError(
        "E-mail ou senha não encontrados. Entre em contato com o administrador do sistema",
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
    } catch (error) {
      console.error("Erro ao deslogar:", error);
    } finally {
      setIsLoggedIn(false);
      setProjects([]);
      setTasks([]);
      setFilteredProjects([]);
      setLoading(true);
      setEmail("");
      setPassword("");
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Verificando autenticação...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70">
          <h1 className="text-2xl font-semibold text-slate-900 mb-3">
            Bem-vindo ao Assistente de Projetos e Tarefas
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Faça login com seu e-mail e senha para acessar os dados.
          </p>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            E-mail
          </label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500"
            placeholder="seu@exemplo.com"
          />

          <label className="block text-sm font-medium text-slate-700 mt-4 mb-2">
            Senha
          </label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500"
            placeholder="Digite sua senha"
          />

          {loginError ? (
            <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {loginError}
            </p>
          ) : null}

          <button
            type="button"
            onClick={handleLogin}
            disabled={loginLoading}
            className="mt-6 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loginLoading ? "Entrando..." : "Entrar"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLogout={handleLogout} showLogout={isLoggedIn} />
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
