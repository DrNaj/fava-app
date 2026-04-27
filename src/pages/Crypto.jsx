import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Crypto() {
  const navigate = useNavigate();

  const holdings = [
    { icon: '₿', name: 'Bitcoin', code: 'BTC', amount: '0.12', value: '$9,336.00', change: '+3.2%', up: true },
    { icon: 'Ξ', name: 'Ethereum', code: 'ETH', amount: '2.5', value: '$4,550.00', change: '-0.5%', up: false },
    { icon: '💲', name: 'Tether', code: 'USDT', amount: '2,000', value: '$2,000.00', change: '0.0%', up: true },
    { icon: '🔶', name: 'BNB', code: 'BNB', amount: '3.2', value: '$1,920.00', change: '+1.8%', up: true },
    { icon: '◎', name: 'Solana', code: 'SOL', amount: '8', value: '$1,434.00', change: '+5.4%', up: true },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title">Crypto</div>
          <div className="page-subtitle">Portfolio & Holdings</div>
        </div>
      </div>

      <div className="card" style={{ textAlign: 'center' }}>
        <div className="balance-label">Total Crypto</div>
        <div className="balance-big">$18,240.00</div>
        <div className="balance-change green">↑ +$482.30 (2.7%) today</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <button className="btn btn-green" style={{ padding: 12 }}>Buy</button>
        <button className="btn btn-red" style={{ padding: 12 }}>Sell</button>
      </div>

      <div className="quick-actions">
        <div className="quick-action">
          <div className="quick-action-icon">↙️</div>
          <div className="quick-action-label">Deposit</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">↗️</div>
          <div className="quick-action-label">Withdraw</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">🔄</div>
          <div className="quick-action-label">Swap</div>
        </div>
        <div className="quick-action" onClick={() => navigate('/earn')}>
          <div className="quick-action-icon">✨</div>
          <div className="quick-action-label">Stake</div>
        </div>
      </div>

      <div className="section-title">Holdings</div>
      <div className="card" style={{ padding: 0 }}>
        {holdings.map((h) => (
          <div className="list-item" key={h.code} style={{ padding: '14px 20px' }}>
            <div className="list-icon">{h.icon}</div>
            <div className="list-info">
              <div className="list-name">{h.name}</div>
              <div className="list-sub">{h.amount} {h.code}</div>
            </div>
            <div className="list-right">
              <div className="list-amount">{h.value}</div>
              <div className={`list-change ${h.up ? 'green' : 'red'}`}>{h.change}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
