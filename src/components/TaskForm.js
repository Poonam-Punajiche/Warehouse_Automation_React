import React, { useState } from 'react';

export default function TaskForm({ availableRobots, onCreate }) {
  const items = ['Widgets', 'Gadgets', 'Boxes', 'Crates'];
  const locations = ['Aisle 1','Aisle 2','Dock','Packaging','Charging Bay','Receiving'];

  const [item, setItem] = useState(items[0]);
  const [source, setSource] = useState(locations[0]);
  const [destination, setDestination] = useState(locations[1]);
  const [robotId, setRobotId] = useState('');
  const [description, setDescription] = useState('');

  function submit(e) {
    e.preventDefault();
    onCreate({ item, source, destination, robotId: robotId || null, description });
    // simple smooth effect: clear description and selection
    setDescription('');
    setRobotId('');
  }

  return (
    <div className="chart" style={{padding:12}}>
      <div style={{fontWeight:600,marginBottom:8}}>Create New Task</div>
      <form onSubmit={submit} style={{display:'grid',gap:8}}>
        <label style={{fontSize:13,color:'#6b7280'}}>Item</label>
        <select value={item} onChange={e=>setItem(e.target.value)} className="search">
          {items.map(it=> <option key={it} value={it}>{it}</option>)}
        </select>

        <label style={{fontSize:13,color:'#6b7280'}}>Source</label>
        <select value={source} onChange={e=>setSource(e.target.value)} className="search">
          {locations.map(l=> <option key={l} value={l}>{l}</option>)}
        </select>

        <label style={{fontSize:13,color:'#6b7280'}}>Destination</label>
        <select value={destination} onChange={e=>setDestination(e.target.value)} className="search">
          {locations.map(l=> <option key={l} value={l}>{l}</option>)}
        </select>

        <label style={{fontSize:13,color:'#6b7280'}}>Assign Robot (optional)</label>
        <select value={robotId} onChange={e=>setRobotId(e.target.value)} className="search">
          <option value="">-- auto assign --</option>
          {availableRobots.map(r=> <option key={r.id} value={r.id}>{r.id} — {r.status}</option>)}
        </select>

        <label style={{fontSize:13,color:'#6b7280'}}>Description</label>
        <input className="search" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Optional short description" />

        <div style={{display:'flex',gap:8,marginTop:6}}>
          <button className="page-btn" type="submit">Create Task</button>
          <button className="page-btn" type="button" onClick={()=>{ setDescription(''); setRobotId(''); }}>Reset</button>
        </div>
      </form>
    </div>
  );
}