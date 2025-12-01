import React from 'react';

export default function Pagination({ page, total, onChange }) {
  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onChange(1)} disabled={page === 1}>First</button>
      <button className="page-btn" onClick={() => onChange(page - 1)} disabled={page === 1}>Prev</button>
      <div style={{ padding: '6px 10px', color: '#374151', borderRadius: 8, background: '#fff', border: '1px solid #e6e9ef' }}>
        {page} / {total}
      </div>
      <button className="page-btn" onClick={() => onChange(page + 1)} disabled={page === total}>Next</button>
      <button className="page-btn" onClick={() => onChange(total)} disabled={page === total}>Last</button>
    </div>
  );
}