import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// --- الابن 1: Form ---
function Form({ onAdd }) {
  const [val, setVal] = useState("");
  return (
    <div className="bg-blue-500 p-8 rounded-t-xl text-white">
      <h2 className="text-2xl font-bold mb-4">To-Do App!</h2>
      <div className="flex gap-2">
        <Input className="bg-white text-black" value={val} onChange={(e)=>setVal(e.target.value)} />
        <Button onClick={()=>{onAdd(val); setVal("")}} className="bg-blue-800">Add</Button>
      </div>
    </div>
  );
}

// --- الابن 2: List ---
function List({ items, onDelete, onToggle }) {
  return (
    <div className="p-6 bg-white space-y-3 border">
      <p className="text-gray-400 text-center italic">Let's get some work done!</p>
      {items.map(t => (
        <div key={t.id} className="flex justify-between items-center border-b pb-2">
          <span onClick={()=>onToggle(t.id)} className={`cursor-pointer ${t.completed ? 'line-through text-gray-300' : ''}`}>
            {t.text}
          </span>
          <Button variant="ghost" className="text-red-500" onClick={()=>onDelete(t.id)}>Delete</Button>
        </div>
      ))}
    </div>
  );
}

// --- الأب: Parent ---
export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const add = (txt) => { if(txt) setTasks([...tasks, {id: Date.now(), text: txt, completed: false}]) };
  const del = (id) => setTasks(tasks.filter(t => t.id !== id));
  const toggle = (id) => setTasks(tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t));

  return (
    <div className="max-w-md mx-auto mt-10 shadow-2xl rounded-xl overflow-hidden">
      <Form onAdd={add} />
      <List items={tasks} onDelete={del} onToggle={toggle} />
    </div>
  );
}