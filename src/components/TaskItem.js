import React from 'react';

function StatusChip({status}) {
  const color = status === 'Pending' ? '#64748b' : status === 'In-progress' ? '#f59e0b' : '#10b981';
  return <div style={{padding:'6px 10px',borderRadius:999,background:color,color:'#fff',fontWeight:600,fontSize:12}}>{status}</div>;
}

export default function TaskItem({ task, onUpdate }) {
  return (
    <div className="robot-card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}} tabIndex={0}>
      <div style={{flex:1}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
          <div style={{fontWeight:700}}>{task.id} — {task.item}</div>
          <div style={{color:'#6b7280'}}>{new Date(task.createdAt).toLocaleString()}</div>
        </div>
        <div style={{marginTop:6,color:'#374151'}}>{task.description || `${task.item} from ${task.source} → ${task.destination}`}</div>
        <div style={{display:'flex',gap:12,marginTop:8,alignItems:'center',color:'#6b7280'}}>
          <div>From: <span style={{color:'#111'}}>{task.source}</span></div>
          <div>To: <span style={{color:'#111'}}>{task.destination}</span></div>
          <div>Robot: <span style={{color:'#111',fontWeight:600}}>{task.robotId || 'Unassigned'}</span></div>
        </div>
      </div>

      <div style={{display:'flex',flexDirection:'column',gap:8,alignItems:'flex-end'}}>
        <StatusChip status={task.status} />
        <div style={{display:'flex',gap:6}}>
          {task.status !== 'In-progress' && task.status !== 'Completed' && (
            <button className="page-btn" onClick={()=>onUpdate(task.id,'In-progress', task.robotId)}>Start</button>
          )}
          {task.status !== 'Completed' && (
            <button className="page-btn" onClick={()=>onUpdate(task.id,'Completed', task.robotId)}>Complete</button>
          )}
        </div>
      </div>
    </div>
  );
}