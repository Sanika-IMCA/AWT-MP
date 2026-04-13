import React, { useState, useEffect } from 'react';

export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Fetch tasks
  useEffect(() => {
    fetch('https://os-backend-sp84.onrender.com/api/todos')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error(err));
  }, []);

  // Add task
  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    fetch('https://os-backend-sp84.onrender.com/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task: newTask })
    })
    .then(res => res.json())
    .then(data => {
      setTasks([data, ...tasks]);
      setNewTask('');
    });
  };

  // Toggle completion
  const toggleTask = (id) => {
    fetch(`https://os-backend-sp84.onrender.com/api/todos/${id}`, { method: 'PUT' })
      .then(res => res.json())
      .then(updatedTask => {
        setTasks(tasks.map(t => t._id === id ? updatedTask : t));
      });
  };

  // Delete task
  const deleteTask = (id) => {
    fetch(`https://os-backend-sp84.onrender.com/api/todos/${id}`, { method: 'DELETE' })
      .then(() => setTasks(tasks.filter(t => t._id !== id)));
  };

  return (
    <div className="h-full w-full bg-transparent p-4 flex flex-col">
      <div className="mb-4 px-2">
        <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Active Tasks</span>
      </div>

      <form onSubmit={addTask} className="mb-4 flex gap-2">
        <input 
          type="text" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 bg-[#181825]/60 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500/50"
        />
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors">
          Add
        </button>
      </form>

      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-2">
        {tasks.map((task) => (
          <div key={task._id} className="flex items-center justify-between bg-[#181825]/40 border border-white/5 p-3 rounded-xl group hover:border-white/10 transition-colors">
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                checked={task.completed}
                onChange={() => toggleTask(task._id)}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />
              <span className={`text-sm ${task.completed ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
                {task.task}
              </span>
            </div>
            <button 
              onClick={() => deleteTask(task._id)}
              className="text-red-400/50 hover:text-red-400 text-xs font-bold opacity-0 group-hover:opacity-100 transition-all"
            >
              ✕
            </button>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="text-center text-gray-500 text-sm mt-10">No tasks pending. You're all caught up!</div>
        )}
      </div>
    </div>
  );
}
