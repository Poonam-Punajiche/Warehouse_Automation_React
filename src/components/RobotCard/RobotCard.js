// filepath: c:\Users\LENOVO\Downloads\robot\warehouse-automation-react\src\components\RobotCard\RobotCard.js
import React from 'react';

function StatusBadge({status}){
  const cls = status==='Idle' ? 'status-idle' : status==='Busy' ? 'status-busy' : 'status-charging';
  return <div className={`status-badge ${cls}`}>{status}</div>;
}

export default function RobotCard({robot}){
  const {id,status,battery,location} = robot;
  return (
    <div className="robot-card" role="listitem" tabIndex={0}>
      <div className="card-row">
        <div>
          <div className="id">{id}</div>
          <div className="location">{location}</div>
        </div>
        <StatusBadge status={status} />
      </div>

      <div style={{marginTop:8}}>
        <div style={{fontSize:13,color:'#374151'}}>Battery</div>
        <div className="progress" aria-valuenow={battery} aria-valuemin="0" aria-valuemax="100" role="progressbar">
          <i style={{width:`${battery}%`}}></i>
        </div>
      </div>

      <div className="card-meta">
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <div style={{fontSize:13,color:'#6b7280'}}>Location</div>
          <div style={{fontSize:13}}>{location}</div>
        </div>
        <div style={{fontWeight:600}}>{battery}%</div>
      </div>
    </div>
  );
}