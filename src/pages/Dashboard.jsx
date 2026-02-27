import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Dashboard() {
  const navigate = useNavigate();
  const [tasks] = useState([]);

  const today = new Date().toISOString().split("T")[0];
  const atrasadas = tasks.filter(t => t.due < today).length;

  return (
    <div
      className="flex min-h-screen bg-cover bg-fixed"
      style={{ backgroundImage: "url('img/landscape.jpg')" }}
    >
      <aside className="w-64 bg-white shadow">
        <img src="img/clock.jpg" className="h-40 w-full object-cover" />
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full text-left p-2 bg-sky-100 rounded"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate("/planificador")}
              className="w-full text-left p-2 hover:bg-sky-100 rounded"
            >
              Planificador
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-10 bg-white/90">
        <h1 className="text-3xl font-bold text-sky-600 mb-8">Bienvenido</h1>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <Card title="Total tareas" value={tasks.length} color="text-sky-500" />
          <Card title="Tareas atrasadas" value={atrasadas} color="text-red-400" />
        </div>

        <button
          onClick={() => navigate("/planificador")}
          className="bg-sky-400 text-white px-6 py-3 rounded"
        >
          Ver Planificador
        </button>
      </main>
    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <p className="text-gray-500">{title}</p>
      <h3 className={`text-3xl font-bold ${color}`}>{value ?? 0}</h3>
    </div>
  );
}

export default Dashboard;