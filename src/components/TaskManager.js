import React, { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import './TaskManager.css';

const initialTasks = [
  {
    id: 'TSK-1001',
    description: 'Move pallet of widgets',
    item: 'Widgets',
    source: 'Aisle 1',
    destination: 'Packaging',
    robotId: null,
    status: 'Pending',
    createdAt: Date.now() - 1000 * 60 * 60,
  },
  {
    id: 'TSK-1002',
    description: 'Deliver boxes to dock',
    item: 'Boxes',
    source: 'Receiving',
    destination: 'Dock',
    robotId: null,
    status: 'Pending',
    createdAt: Date.now() - 1000 * 60 * 30,
  },
];

export default function TaskManager({ robots }) {
  const [tasks, setTasks] = useState(initialTasks);

  function addTask(payload) {
    const newTask = {
      id: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
      description: payload.description || `${payload.item} transfer`,
      item: payload.item,
      source: payload.source,
      destination: payload.destination,
      robotId: payload.robotId || null,
      status: payload.robotId ? 'In-progress' : 'Pending',
      createdAt: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
  }

  function updateTaskStatus(taskId, newStatus, robotId = null) {
    setTasks(prev => prev.map(t => (t.id === taskId ? { ...t, status: newStatus, robotId: robotId ?? t.robotId } : t)));
  }

  // available robots for assignment: those not Busy
  const availableRobots = robots.filter(r => r.status !== 'Busy');

  return (
    <div className="tasks-container">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'}}>
        <div style={{fontSize:20,fontWeight:600}}>Tasks</div>
        <div style={{color:'#6b7280'}}>Create and manage tasks — assign robots and track progress</div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:16,marginTop:12}}>
        <div>
          <TaskList tasks={tasks} onUpdateStatus={updateTaskStatus} />
        </div>
        <div>
          <TaskForm availableRobots={availableRobots} onCreate={addTask} />
        </div>
      </div>
    </div>
  );
}