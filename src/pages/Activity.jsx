import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Activity() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const transactions = [
    { icon: '💰', name: 'Deposit', sub: 'Bank transfer — Chase', amount: '+$5,000.00', green: true, date: 'Apr 26', status: 'Completed', type: 'in' },
    { icon: '📈', name: 'BTC/USD Long', sub: 'Trade closed — Profit', amount: '+$340.00', green: true, date: 'Apr 26', status: 'Completed', type: 'trading' },
    { icon: '↗️', name: 'Sent to Ahmed K.', sub: 'External transfer', amount: '-$1,200.00', green: false, date: 'Apr 25', status: 'Completed', type: 'out' },
    { icon: '💸', name: 'Earn Payout', sub: 'Weekly return', amount: '+$400.00', green: true, date: 'Apr 25', status: 'Completed', type: 'in' },
    { icon: '🛒', name: 'Amazon', sub: 'Card payment', amount: '-$84.99', green: false, date: 'Apr 24', status: 'Completed', type: 'out' },
    { icon: '🔄', name: 'EUR → USD', sub: 'Currency conversion', amount: '+$2,180.00', green: true, date: 'Apr 24', status: 'Completed', type: 'in' },
    { icon: '📉', name: 'EUR/USD Short', sub: 'Position opened', amount: '-$2,500.00', green: false, date: 'Apr 23', status: 'Open', type: 'trading' },
    { icon: '↗️', name: 'Sent to Mia W.', sub: 'Internal transfer', amount: '-$350.00', green: false, date: 'Apr 23', status: 'Completed', type: 'out' },
    { icon: '🚗', name: 'Uber', sub: 'Card payment', amount: '-$23.40', green: false, date: 'Apr 22', status: 'Completed', type: 'out' },
    { icon: '💰', name: 'Deposit', sub: 'Wire transfer', amount: '+$10,000.00', green: true, date: 'Apr 20', status: 'Completed', type: 'in' },
  ];

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'in', label: 'Money In' },
    { key: 'out', label: 'Money Out' },
    { key: 'trading', label: 'Trading' },
  ];

  const filtered = filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Activity</div>
      </div>

      <div className="tabs">
        {filters.map((f) => (
          <div key={f.key} className={`tab ${filter === f.key ? 'active' : ''}`} onClick={() => setFilter(f.key)}>
            {f.label}
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 0 }}>
        {filtered.map((t, i) => (
          <div className="list-item" key={i} style={{ padding: '14px 20px' }}>
            <div className="list-icon">{t.icon}</div>
            <div className="list-info">
              <div className="list-name">{t.name}</div>
              <div className="list-sub">{t.sub}</div>
            </div>
            <div className="list-right">
              <div className={`list-amount ${t.green ? 'green' : 'red'}`}>{t.amount}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end', marginTop: 2 }}>
                <span style={{ fontSize: 11, color: 'var(--text3)' }}>{t.date}</span>
                <span className={`tag ${t.status === 'Completed' ? 'tag-green' : 'tag-blue'}`} style={{ fontSize: 10, padding: '2px 6px' }}>{t.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text3)' }}>
          No transactions found
        </div>
      )}
    </div>
  );
}
