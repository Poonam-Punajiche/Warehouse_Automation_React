import React, { useMemo } from 'react';
import InventoryList from './InventoryList';
import inventoryData from '../data/inventory';

export default function InventoryManager() {
  // simple stock distribution counts for optional chart
  const counts = useMemo(() => {
    const map = {};
    inventoryData.forEach(i => {
      map[i.location] = (map[i.location] || 0) + i.qty;
    });
    return map;
  }, []);

  const locations = Object.keys(counts);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ fontSize: 20, fontWeight: 600 }}>Inventory</div>
        <div style={{ color: '#6b7280' }}>View and manage items — low stock items highlighted</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16, marginTop: 12 }}>
        <div>
          <InventoryList />
        </div>

        <aside className="chart" style={{ padding: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Stock by location</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {locations.map(loc => {
              const val = counts[loc];
              return (
                <div key={loc} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ color: '#374151' }}>{loc}</div>
                  <div style={{ fontWeight: 700 }}>{val}</div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}