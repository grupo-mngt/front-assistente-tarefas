export interface Project {
  id: string;
  name: string;
  description: string;
  owner: string | null;
  status: "active" | "paused" | "done" | "blocked" | "canceled";
  pending: boolean;
  source_message_id: string;
  people_involved: string[];
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  project_id: string;
  responsible: string | null;
  status: "pending" | "doing" | "done" | "blocked" | "canceled";
  due_date: string | null;
  source_message_id: string;
  source_type: string;
  priority_signal: string;
  confidence: number;
  similarity_hash: string;
  decision_reason: string;
  created_at: string;
  updated_at: string;
}
