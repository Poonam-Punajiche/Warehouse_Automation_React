import React, { useMemo, useState, useEffect } from 'react';
import robotsData from './data/robots';
import './App.css';
import './index.css';
import RobotCard from './components/RobotCard/RobotCard';
import StatusChart from './components/StatusChart';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';
import TaskManager from './components/TaskManager';
import InventoryManager from './components/InventoryManager';
import ThemeToggle from './components/ThemeToggle';
import Filters from './components/Filters';
import MapView from './components/MapView';

const ITEMS_PER_PAGE = 8;

export default function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [view, setView] = useState('cards'); // 'cards' | 'tasks' | 'inventory'
  const [filters, setFilters] = useState({ status: 'All', minBattery: 0, location: 'All' });
  const [showMap, setShowMap] = useState(true);

  // derive locations from robots data
  const locations = useMemo(
    () => Array.from(new Set(robotsData.map((r) => r.location).filter(Boolean))),
    []
  );

  // filtered robots by search + advanced filters
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return robotsData.filter((r) => {
      if (q && !(r.id.toLowerCase().includes(q) || r.location.toLowerCase().includes(q) || r.status.toLowerCase().includes(q))) {
        return false;
      }
      if (filters.status !== 'All' && r.status !== filters.status) return false;
      if (filters.location !== 'All' && r.location !== filters.location) return false;
      if ((r.battery || 0) < (filters.minBattery || 0)) return false;
      return true;
    });
  }, [query, filters]);

  useEffect(() => {
    setPage(1);
  }, [query, filters, view]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const current = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const counts = useMemo(() => {
    const map = { Idle: 0, Busy: 0, Charging: 0 };
    filtered.forEach((r) => {
      map[r.status] = (map[r.status] || 0) + 1;
    });
    return map;
  }, [filtered]);

  function goPage(p) {
    const next = Math.max(1, Math.min(totalPages, p));
    setPage(next);
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="title">Robot Overview</div>
          <div style={{ color: '#6b7280', marginTop: 6 }}>Overview of robots, tasks and inventory</div>
        </div>

        <div className="controls">
          <SearchBar value={query} onChange={setQuery} placeholder="Search by ID, location or status" />

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginLeft: 8 }}>
            <Filters
              status={filters.status}
              minBattery={filters.minBattery}
              location={filters.location}
              locations={locations}
              onChange={(chg) => setFilters((prev) => ({ ...prev, ...chg }))}
            />
            <button
              className="page-btn"
              onClick={() => setShowMap((v) => !v)}
              aria-pressed={showMap}
              title="Toggle map"
            >
              {showMap ? 'Hide map' : 'Show map'}
            </button>
            <ThemeToggle />
          </div>

          <div className="view-toggle" role="group" aria-label="view toggle" style={{ marginLeft: 12 }}>
            <button className="page-btn" onClick={() => setView('cards')} aria-pressed={view === 'cards'}>
              Cards
            </button>
            <button className="page-btn" onClick={() => setView('tasks')} aria-pressed={view === 'tasks'}>
              Tasks
            </button>
            <button className="page-btn" onClick={() => setView('inventory')} aria-pressed={view === 'inventory'}>
              Inventory
            </button>
          </div>
        </div>
      </div>

      <StatusChart counts={counts} />

      {showMap && view === 'cards' && <MapView robots={filtered} />}

      <div style={{ marginTop: 16 }}>
        {view === 'tasks' && <TaskManager robots={robotsData} />}

        {view === 'inventory' && <InventoryManager />}

        {view === 'cards' && (
          <>
            <div className="card-grid" role="list">
              {current.map((r) => (
                <RobotCard key={r.id} robot={r} />
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
              <div style={{ color: '#6b7280' }}>{filtered.length} robots</div>
              <Pagination page={page} total={totalPages} onChange={goPage} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}