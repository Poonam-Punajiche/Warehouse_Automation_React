import React from 'react';

/* simple location -> grid cell mapping */
const POS = {
  'Aisle 1': [0,0],
  'Aisle 2': [1,0],
  'Dock': [2,0],
  'Packaging': [0,1],
  'Charging Bay': [1,1],
  'Receiving': [2,1]
};

function Dot({ status }) {
  const color = status === 'Idle' ? '#64748b' : status === 'Busy' ? '#f59e0b' : '#10b981';
  return <div className="robot-dot" style={{background: color}} title={status} />;
}

export default function MapView({ robots = [] }) {
  // map robots to positions
  const placed = robots.map(r => {
    const p = POS[r.location] || [0,0];
    const idx = p[0] + p[1]*3;
    return { ...r, idx };
  });

  return (
    <div style={{marginTop:12}}>
      <div style={{fontWeight:600,marginBottom:8}}>Warehouse map (2D)</div>
      <div className="map-grid" role="img" aria-label="warehouse map">
        {Array.from({length:6}).map((_,i)=>(
          <div key={i} className="map-cell">
            {placed.filter(p=>p.idx===i).map(r=>(
              <div key={r.id} style={{display:'flex',gap:6,alignItems:'center'}}>
                <Dot status={r.status} /><div style={{fontSize:12}}>{r.id}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}