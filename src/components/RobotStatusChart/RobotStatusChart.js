// filepath: c:\Users\LENOVO\Downloads\robot\warehouse-automation-react\src\components\StatusChart.js
import React from 'react';

export default function StatusChart({counts}){
  const total = counts.Idle + counts.Busy + counts.Charging || 1;
  const items = [
    {label:'Idle',value:counts.Idle,color:'#64748b'},
    {label:'Busy',value:counts.Busy,color:'#f59e0b'},
    {label:'Charging',value:counts.Charging,color:'#10b981'}
  ];
  return (
    <div className="chart" aria-hidden={false}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div style={{fontWeight:600}}>Robot distribution</div>
        <div style={{color:'#6b7280',fontSize:13}}>{total} robots</div>
      </div>
      <div className="chart-bars">
        {items.map(it=>{
          const height = Math.round((it.value/total)*100);
          return (
            <div key={it.label} className="bar">
              <div className="bar-rect" style={{height:120,justifyContent:'flex-end'}}>
                <div className="bar-fill" style={{height:`${height}%`,background:it.color}}/>
              </div>
              <div className="bar-label">{it.label} ({it.value})</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}