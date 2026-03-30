import { StatusLegend } from "../../lib/status";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4">
      <h1 className="text-2xl font-bold">Assistente de Tarefas</h1>
      <div className="mt-3 flex flex-wrap gap-4">
        {StatusLegend.map((status) => (
          <div key={status.value} className="flex items-center gap-2 text-sm">
            <span
              className={`w-3 h-3 rounded-full ${status.colorClass}`}
            ></span>
            <span>{status.label}</span>
          </div>
        ))}
      </div>
    </header>
  );
}
