import { supabase } from "./supabase";
import { Project, Task } from "./types";

// Funções para buscar dados do Supabase
export async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase.from("projects").select("*");

  if (error) {
    console.error("Error fetching projects:", error);
    return [];
  }

  return data || [];
}

export async function fetchTasks(): Promise<Task[]> {
  const { data, error } = await supabase.from("tasks").select("*");

  if (error) {
    console.error("Error fetching tasks:", error);
    return [];
  }

  return data || [];
}
