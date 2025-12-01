import React from 'react';

export default function Filters({ status, minBattery, location, locations, onChange }) {
  return (
    <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
      <select
        value={status}
        onChange={(e)=>onChange({ status: e.target.value })}
        className="search"
        aria-label="Filter by status"
        style={{minWidth:140}}
      >
        <option value="All">All statuses</option>
        <option value="Idle">Idle</option>
        <option value="Busy">Busy</option>
        <option value="Charging">Charging</option>
      </select>

      <input
        type="number"
        className="search"
        value={minBattery}
        onChange={(e)=>onChange({ minBattery: Number(e.target.value||0) })}
        min="0"
        max="100"
        aria-label="Minimum battery"
        style={{width:120}}
      />

      <select
        value={location}
        onChange={(e)=>onChange({ location: e.target.value })}
        className="search"
        aria-label="Filter by location"
        style={{minWidth:160}}
      >
        <option value="All">All locations</option>
        {locations.map(l=> <option key={l} value={l}>{l}</option>)}
      </select>
    </div>
  );
}