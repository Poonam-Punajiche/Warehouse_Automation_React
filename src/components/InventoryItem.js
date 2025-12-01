import React from 'react';

export default function InventoryItem({ item, lowThreshold = 10 }) {
  const low = (item?.qty || 0) <= lowThreshold;
  return (
    <div
      className={`robot-card ${low ? 'low-stock' : ''}`}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
      }}
      tabIndex={0}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
          <div style={{ fontWeight: 700, color: 'var(--accent)' }}>
            {item.name} <span style={{ color: 'var(--muted)', fontWeight: 600 }}>({item.id})</span>
          </div>
          <div style={{ color: 'var(--muted)' }}>{item.location}</div>
        </div>

        <div style={{ marginTop: 6, color: 'var(--accent)' }}>
          Quantity: <span style={{ fontWeight: 700 }}>{item.qty}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
        <div style={{
          padding: '6px 10px',
          borderRadius: 999,
          background: low ? 'var(--danger)' : 'var(--success)',
          color: '#fff',
          fontWeight: 600,
          fontSize: 12,
        }}>
          {low ? 'Low stock' : 'In stock'}
        </div>
      </div>
    </div>
  );
}