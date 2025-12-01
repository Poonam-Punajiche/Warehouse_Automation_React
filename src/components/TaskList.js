import React, { useMemo, useState } from 'react';
import TaskItem from './TaskItem';
import SearchBar from './SearchBar';
import Pagination from './Pagination';

const ITEMS_PER_PAGE = 5;

export default function TaskList({ tasks, onUpdateStatus }) {
  const [tab, setTab] = useState('active'); // 'active' | 'completed'
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(()=>{
    const base = tab === 'completed' ? tasks.filter(t=>t.status === 'Completed') : tasks.filter(t=>t.status !== 'Completed');
    const qq = q.trim().toLowerCase();
    if(!qq) return base;
    return base.filter(t=> t.id.toLowerCase().includes(qq) || (t.description||'').toLowerCase().includes(qq) || (t.item||'').toLowerCase().includes(qq));
  },[tasks, tab, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const pageItems = filtered.slice((page-1)*ITEMS_PER_PAGE, page*ITEMS_PER_PAGE);

  function goPage(p){
    const next = Math.max(1, Math.min(totalPages, p));
    setPage(next);
  }

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
        <div style={{display:'flex',gap:8}}>
          <button className="page-btn" onClick={()=>{setTab('active'); setPage(1);}} aria-pressed={tab==='active'}>Active</button>
          <button className="page-btn" onClick={()=>{setTab('completed'); setPage(1);}} aria-pressed={tab==='completed'}>Completed</button>
        </div>
        <div style={{minWidth:220}}>
          <SearchBar value={q} onChange={(v)=>{ setQ(v); setPage(1); }} placeholder="Search tasks..." />
        </div>
      </div>

      <div style={{marginTop:12,display:'grid',gap:8}}>
        {pageItems.map(t=> (
          <TaskItem key={t.id} task={t} onUpdate={onUpdateStatus} />
        ))}

        {pageItems.length === 0 && <div style={{color:'#6b7280',padding:12,background:'#fff',borderRadius:8}}>No tasks found</div>}
      </div>

      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
        <div style={{color:'#6b7280'}}>{filtered.length} tasks</div>
        <Pagination page={page} total={totalPages} onChange={goPage} />
      </div>
    </div>
  );
}