import React, { useMemo, useState } from 'react';
import InventoryItem from './InventoryItem';
import SearchBar from './SearchBar';
import Pagination from './Pagination';
import inventoryData from '../data/inventory';

const ITEMS_PER_PAGE = 6;

export default function InventoryList() {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return inventoryData;
    return inventoryData.filter(i =>
      i.name.toLowerCase().includes(qq) ||
      i.id.toLowerCase().includes(qq) ||
      i.location.toLowerCase().includes(qq)
    );
  }, [q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const pageItems = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function goPage(p) {
    const next = Math.max(1, Math.min(totalPages, p));
    setPage(next);
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 600 }}>Inventory</div>
        <div style={{ minWidth: 220 }}>
          <SearchBar value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search inventory..." />
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
        {pageItems.map(it => <InventoryItem key={it.id} item={it} />)}
        {pageItems.length === 0 && <div style={{ color: '#6b7280', padding: 12, background: '#fff', borderRadius: 8 }}>No items found</div>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <div style={{ color: '#6b7280' }}>{filtered.length} items</div>
        <Pagination page={page} total={totalPages} onChange={goPage} />
      </div>
    </div>
  );
}