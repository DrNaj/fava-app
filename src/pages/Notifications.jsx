import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Notifications() {
  const navigate = useNavigate();

  const notifications = [
    { icon: '📈', title: 'Trade Executed', message: 'BTC/USD long closed at $77,800 — Profit +$340.00', time: '2h ago', type: 'trade' },
    { icon: '💰', title: 'Deposit Received', message: '$5,000.00 from Chase ••4821 has been credited', time: '3h ago', type: 'money' },
    { icon: '💸', title: 'Payout Scheduled', message: 'Next Earn payout of $400.00 on May 9, 2026', time: '1d ago', type: 'earn' },
    { icon: '🔔', title: 'Price Alert', message: 'BTC crossed $77,000 — up 1.2% today', time: '1d ago', type: 'alert' },
    { icon: '🛡️', title: 'Security Alert', message: 'New login from Safari on macOS — Was this you?', time: '2d ago', type: 'security' },
    { icon: '💳', title: 'Card Transaction', message: 'Amazon purchase of $84.99 approved', time: '2d ago', type: 'card' },
    { icon: '🎉', title: 'Tier Upgrade', message: 'Congratulations! You have been upgraded to Gold tier', time: '5d ago', type: 'promo' },
    { icon: '📊', title: 'Weekly Report', message: 'Your portfolio gained +2.4% this week. View summary.', time: '6d ago', type: 'report' },
  ];

  const typeColors = {
    trade: 'tag-green',
    money: 'tag-green',
    earn: 'tag-blue',
    alert: 'tag-blue',
    security: 'tag-red',
    card: 'tag-blue',
    promo: 'tag-green',
    report: 'tag-blue',
  };

  return (
    <div className="page">
      <div className="page-header">
        <div style={{ cursor: 'pointer', fontSize: 20 }} onClick={() => navigate(-1)}>←</div>
        <div className="page-title">Notifications</div>
        <div style={{ fontSize: 13, color: 'var(--green)', cursor: 'pointer' }}>Mark all read</div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {notifications.map((n, i) => (
          <div className="list-item" key={i} style={{ padding: '16px 20px', alignItems: 'flex-start' }}>
            <div className="list-icon" style={{ marginTop: 2 }}>{n.icon}</div>
            <div className="list-info" style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <div className="list-name">{n.title}</div>
                <span style={{ fontSize: 11, color: 'var(--text3)', flexShrink: 0 }}>{n.time}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.4 }}>{n.message}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
