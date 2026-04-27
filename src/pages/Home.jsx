import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const portfolio = [
    { label: 'Cash', value: '$25,450', color: '#4a90d9' },
    { label: 'Crypto', value: '$18,240', color: '#8b5cf6' },
    { label: 'Trading', value: '$60,880', color: '#00d4aa' },
    { label: 'Wealth', value: '$23,880', color: '#f0b90b' },
  ];

  const markets = [
    { name: 'BTC', price: '$77,800', change: '+1.2%', up: true, icon: '₿' },
    { name: 'ETH', price: '$1,820', change: '-0.5%', up: false, icon: 'Ξ' },
    { name: 'Gold', price: '$3,320', change: '+0.8%', up: true, icon: '🥇' },
  ];

  const activity = [
    { icon: '💰', name: 'Deposit received', sub: 'From Chase ••4821', amount: '+$5,000.00', green: true, time: '2h ago' },
    { icon: '📈', name: 'BTC/USD Trade', sub: 'Long — Closed', amount: '+$340.00', green: true, time: '5h ago' },
    { icon: '💸', name: 'Earn Payout', sub: 'Weekly return', amount: '+$400.00', green: true, time: '1d ago' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title">Good Morning, Naj</div>
          <div className="page-subtitle">Here's your portfolio today</div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div onClick={() => navigate('/notifications')} style={{ cursor: 'pointer', fontSize: 20 }}>🔔</div>
          <div onClick={() => navigate('/profile')} className="avatar" style={{ width: 36, height: 36, fontSize: 13 }}>NJ</div>
        </div>
      </div>

      <div className="card" style={{ textAlign: 'center' }}>
        <div className="balance-label">Net Worth</div>
        <div className="balance-big">$128,450.00</div>
        <div className="balance-change green">↑ +2.4% ($3,012.80) this month</div>
      </div>

      <div className="quick-actions">
        <div className="quick-action" onClick={() => navigate('/send')}>
          <div className="quick-action-icon">↗️</div>
          <div className="quick-action-label">Send</div>
        </div>
        <div className="quick-action" onClick={() => navigate('/trading')}>
          <div className="quick-action-icon">📊</div>
          <div className="quick-action-label">Trade</div>
        </div>
        <div className="quick-action" onClick={() => navigate('/wallet')}>
          <div className="quick-action-icon">🔄</div>
          <div className="quick-action-label">Convert</div>
        </div>
        <div className="quick-action" onClick={() => navigate('/earn')}>
          <div className="quick-action-icon">✨</div>
          <div className="quick-action-label">Earn</div>
        </div>
      </div>

      <div className="section-title">Portfolio</div>
      <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {portfolio.map((p) => (
          <div key={p.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: 4, background: p.color, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{p.label}</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{p.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-title">Markets</div>
      <div className="card" style={{ padding: 0 }}>
        {markets.map((m) => (
          <div className="list-item" key={m.name} style={{ padding: '14px 20px' }}>
            <div className="list-icon">{m.icon}</div>
            <div className="list-info">
              <div className="list-name">{m.name}</div>
            </div>
            <div className="list-right">
              <div className="list-amount">{m.price}</div>
              <div className={`list-change ${m.up ? 'green' : 'red'}`}>{m.change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-title">Recent Activity</div>
      <div className="card" style={{ padding: 0 }}>
        {activity.map((a, i) => (
          <div className="list-item" key={i} style={{ padding: '14px 20px' }}>
            <div className="list-icon">{a.icon}</div>
            <div className="list-info">
              <div className="list-name">{a.name}</div>
              <div className="list-sub">{a.sub}</div>
            </div>
            <div className="list-right">
              <div className={`list-amount ${a.green ? 'green' : 'red'}`}>{a.amount}</div>
              <div className="list-change" style={{ color: 'var(--text3)' }}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
