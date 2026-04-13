import { StatusLegend } from "../../lib/status";

interface HeaderProps {
  showLogout?: boolean;
  onLogout?: () => void;
}

export default function Header({ showLogout = false, onLogout }: HeaderProps) {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Assistente de Tarefas</h1>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            {StatusLegend.map((status) => (
              <div key={status.value} className="flex items-center gap-2">
                <span
                  className={`w-3 h-3 rounded-full ${status.colorClass}`}
                ></span>
                <span>{status.label}</span>
              </div>
            ))}
          </div>
        </div>

        {showLogout && onLogout ? (
          <button
            type="button"
            onClick={onLogout}
            className="rounded-2xl border border-white/70 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Sair
          </button>
        ) : null}
      </div>
    </header>
  );
}
