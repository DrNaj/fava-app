import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Card() {
  const navigate = useNavigate();

  const transactions = [
    { icon: '🛒', name: 'Amazon', sub: 'Online purchase', amount: '-$84.99', date: 'Apr 26, 2026' },
    { icon: '🚗', name: 'Uber', sub: 'Transportation', amount: '-$23.40', date: 'Apr 25, 2026' },
    { icon: '🍎', name: 'Apple', sub: 'App Store', amount: '-$9.99', date: 'Apr 24, 2026' },
    { icon: '🎬', name: 'Netflix', sub: 'Subscription', amount: '-$15.99', date: 'Apr 23, 2026' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Card</div>
      </div>

      <div className="visa-card" style={{ marginBottom: 16 }}>
        <div className="visa-logo">VISA</div>
        <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>FAVA CAPITAL</div>
        <div className="visa-card-number">•••• •••• •••• 4829</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div className="visa-card-name">NAJ</div>
            <div className="visa-card-exp">09/28</div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text3)' }}>DEBIT</div>
        </div>
      </div>

      <div className="card" style={{ textAlign: 'center' }}>
        <div className="balance-label">Card Balance</div>
        <div style={{ fontSize: 28, fontWeight: 800 }}>$15,200.00</div>
      </div>

      <div className="quick-actions">
        <div className="quick-action">
          <div className="quick-action-icon">❄️</div>
          <div className="quick-action-label">Freeze</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">🔢</div>
          <div className="quick-action-label">PIN</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">📏</div>
          <div className="quick-action-label">Limits</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">📱</div>
          <div className="quick-action-label">Apple Pay</div>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>Spending this month</div>
          <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>$2,400.00</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>Limit</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>$10,000</div>
        </div>
      </div>
      <div className="progress-bar" style={{ marginTop: -8, marginBottom: 16 }}>
        <div className="progress-fill" style={{ width: '24%' }} />
      </div>

      <div className="section-title">Recent Transactions</div>
      <div className="card" style={{ padding: 0 }}>
        {transactions.map((t, i) => (
          <div className="list-item" key={i} style={{ padding: '14px 20px' }}>
            <div className="list-icon">{t.icon}</div>
            <div className="list-info">
              <div className="list-name">{t.name}</div>
              <div className="list-sub">{t.sub}</div>
            </div>
            <div className="list-right">
              <div className="list-amount red">{t.amount}</div>
              <div className="list-change" style={{ color: 'var(--text3)' }}>{t.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
