import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, ListTodo } from 'lucide-react';

function App() {
  // Demo tasks ke saath state initialize ki hai
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Finish React Assignment", done: false },
      { id: 2, text: "Design FICA.app landing page", done: true },
      { id: 3, text: "Prepare for Compiler Construction exam", done: false }
    ];
  });
  
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completedTasks = tasks.filter(t => t.done).length;
  const progress = tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([{ id: Date.now(), text: input, done: false }, ...tasks]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex justify-center items-center p-6">
      <div className="w-full max-w-xl bg-[#1e293b] p-8 rounded-3xl shadow-2xl border border-white/10">
        
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <ListTodo className="text-blue-500" size={32} />
            <h1 className="text-3xl font-bold">My Taskboard</h1>
          </div>
          <p className="text-slate-400">Complete your goals one step at a time.</p>
          
          <div className="mt-6 bg-slate-700 h-3 rounded-full overflow-hidden flex">
            <div className="bg-blue-500 h-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-right text-xs text-slate-400 mt-2">{progress}% Completed</p>
        </div>

        {/* Input Section */}
        <form onSubmit={addTask} className="flex gap-3 mb-8">
          <input 
            className="flex-1 bg-slate-800 border border-slate-600 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 transition"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="bg-blue-600 px-6 rounded-xl hover:bg-blue-500 active:scale-95 transition flex items-center gap-2 font-semibold">
            <Plus size={20} /> Add
          </button>
        </form>

        {/* List Section */}
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {tasks.map(task => (
            <div 
              key={task.id} 
              className="group flex items-center justify-between p-4 bg-slate-800 rounded-xl border border-transparent hover:border-slate-600 transition"
            >
              <div 
                className="flex items-center gap-3 cursor-pointer flex-1" 
                onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, done: !t.done} : t))}
              >
                {task.done ? <CheckCircle className="text-green-500" /> : <Circle className="text-slate-500" />}
                <span className={`text-md ${task.done ? "line-through text-slate-500" : "text-white"}`}>
                  {task.text}
                </span>
              </div>
              <button 
                onClick={() => setTasks(tasks.filter(t => t.id !== task.id))} 
                className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;