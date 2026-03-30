export type ProjectStatusValue =
  | "active"
  | "paused"
  | "done"
  | "blocked"
  | "canceled";

export type TaskStatusValue =
  | "pending"
  | "doing"
  | "done"
  | "blocked"
  | "canceled";

export interface StatusConfig {
  value: string;
  label: string;
  colorClass: string;
}

export const ProjectStatusConfig: Record<ProjectStatusValue, StatusConfig> = {
  active: { value: "active", label: "Em andamento", colorClass: "bg-blue-500" },
  paused: { value: "paused", label: "Atrasado", colorClass: "bg-yellow-500" },
  done: { value: "done", label: "Concluído", colorClass: "bg-green-500" },
  blocked: { value: "blocked", label: "Bloqueado", colorClass: "bg-red-500" },
  canceled: {
    value: "canceled",
    label: "Cancelado",
    colorClass: "bg-gray-500",
  },
};

export const TaskStatusConfig: Record<TaskStatusValue, StatusConfig> = {
  pending: { value: "pending", label: "Atrasado", colorClass: "bg-yellow-500" },
  doing: { value: "doing", label: "Em andamento", colorClass: "bg-blue-500" },
  done: { value: "done", label: "Concluído", colorClass: "bg-green-500" },
  blocked: { value: "blocked", label: "Bloqueado", colorClass: "bg-red-500" },
  canceled: {
    value: "canceled",
    label: "Cancelado",
    colorClass: "bg-gray-500",
  },
};

export const StatusLegend = [
  ProjectStatusConfig.done,
  ProjectStatusConfig.active,
  ProjectStatusConfig.blocked,
  ProjectStatusConfig.paused,
  ProjectStatusConfig.canceled,
];

export const getStatusConfig = (status?: string): StatusConfig => {
  if (!status)
    return {
      value: "unknown",
      label: "Desconhecido",
      colorClass: "bg-gray-400",
    };
  if (Object.prototype.hasOwnProperty.call(ProjectStatusConfig, status)) {
    return ProjectStatusConfig[status as ProjectStatusValue];
  }
  if (Object.prototype.hasOwnProperty.call(TaskStatusConfig, status)) {
    return TaskStatusConfig[status as TaskStatusValue];
  }
  return { value: status, label: status, colorClass: "bg-gray-400" };
};
