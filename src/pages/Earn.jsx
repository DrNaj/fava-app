import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Earn() {
  const navigate = useNavigate();

  const payouts = [
    { date: 'Apr 15, 2026', amount: '+$400.00', status: 'Paid' },
    { date: 'Apr 1, 2026', amount: '+$400.00', status: 'Paid' },
    { date: 'Mar 18, 2026', amount: '+$380.00', status: 'Paid' },
  ];

  const progressPct = 60;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title">Earn</div>
          <div className="page-subtitle">Wealth Management</div>
        </div>
        <span className="tag tag-green">20% p.a.</span>
      </div>

      <div className="card" style={{ textAlign: 'center' }}>
        <div className="balance-label">Current Value</div>
        <div className="balance-big">$26,880.00</div>
        <div className="balance-change green">↑ +$2,880.00 (+12.0%)</div>
        <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>Capital invested: $24,000.00</div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>Next Payout</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>$400.00</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>In</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>12 days</div>
          </div>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text3)', marginTop: 6 }}>
          <span>Apr 15</span>
          <span>May 9</span>
        </div>
      </div>

      <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Total Returns</div>
          <div style={{ fontSize: 18, fontWeight: 700 }} className="green">+$2,880.00</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Annual Rate</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>20% p.a.</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Payouts Received</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>7</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Since</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Jan 2026</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '16px 0' }}>
        <button className="btn btn-primary" style={{ padding: 12 }}>Deposit</button>
        <button className="btn btn-secondary" style={{ padding: 12 }}>Withdraw</button>
      </div>

      <div className="section-title">Payout History</div>
      <div className="card" style={{ padding: 0 }}>
        {payouts.map((p, i) => (
          <div className="list-item" key={i} style={{ padding: '14px 20px' }}>
            <div className="list-icon">💸</div>
            <div className="list-info">
              <div className="list-name">{p.amount}</div>
              <div className="list-sub">{p.date}</div>
            </div>
            <div className="list-right">
              <span className="tag tag-green">{p.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
