import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DndContext, useDraggable, useDroppable } from "@dnd-kit/core";

const hours = Array.from({ length: 19 }, (_, i) => [`${i + 5}:00`, `${i + 5}:30`]).flat();

const Task = ({ task }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: task.id });
  return (
    <div ref={setNodeRef} style={{ transform: transform ? `translate(${transform.x}px,${transform.y}px)` : undefined }}
      {...listeners} {...attributes} className="bg-sky-400 text-white px-3 py-1 rounded cursor-pointer">
      {task.title}
    </div>
  );
};

const Slot = ({ time, tasks }) => {
  const { setNodeRef } = useDroppable({ id: time });
  const task = tasks.find(t => t.time === time);
  return (
    <div className="grid grid-cols-12 border-b h-14">
      <div className="col-span-2 p-2 text-sky-500 bg-sky-50 border-r">{time}</div>
      <div ref={setNodeRef} className="col-span-10 flex items-center px-2">
        {task && <Task task={task} />}
      </div>
    </div>
  );
};

export default function Planificador() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState("");

  const addTask = () => {
    if (!title) return;
    setTasks([...tasks, { id: Date.now().toString(), title, time: hours[0] }]);
    setTitle(""); setModal(false);
  };

  return (
    <div className="flex min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('img/landscape.jpg')" }}>
      <aside className="w-64 bg-white shadow">
        <img src="img/clock.jpg" className="h-40 w-full object-cover" />
        <div className="p-6 space-y-4">
          {[["Dashboard", () => navigate("/dashboard")], ["Planificador", null]].map(([label, fn]) => (
            <button key={label} onClick={fn} className={`w-full text-left p-2 rounded ${fn ? "hover:bg-sky-100" : "bg-sky-100"}`}>{label}</button>
          ))}
        </div>
      </aside>

      <main className="flex-1 p-10 bg-white/90">
        <div className="flex justify-between mb-6">
          <h1 className="text-2xl font-bold text-sky-600">Daily Planner</h1>
          <div className="flex items-center gap-4">
            <input type="date" className="border p-2 rounded" />
            <button onClick={() => setModal(true)} className="bg-sky-400 text-white px-4 py-2 rounded">Nueva tarea</button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-6">
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-bold text-sky-600 mb-3">Top Prioridades</h3>
              <div className="space-y-2">{[0,1,2].map(i => <input key={i} className="w-full border p-2 rounded" />)}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-bold text-sky-600 mb-3">Ideas</h3>
              <textarea className="w-full border p-2 rounded h-64 resize-none" />
            </div>
          </div>

          <div className="col-span-2">
            <DndContext onDragEnd={e => e.over && setTasks(tasks.map(t => t.id === e.active.id ? { ...t, time: e.over.id } : t))}>
              <div className="bg-white rounded shadow">
                {hours.map(time => <Slot key={time} time={time} tasks={tasks} />)}
              </div>
            </DndContext>
          </div>
        </div>
      </main>

      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-80">
            <input placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} className="w-full border p-2 mb-4 rounded" />
            <button onClick={addTask} className="w-full bg-sky-400 text-white p-2 rounded">Guardar</button>
          </div>
        </div>
      )}
    </div>
  );
}