import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Wallet() {
  const navigate = useNavigate();

  const currencies = [
    { flag: '🇺🇸', code: 'USD', symbol: '$', balance: '15,200.00', equivalent: '' },
    { flag: '🇪🇺', code: 'EUR', symbol: '€', balance: '4,800.00', equivalent: '≈ $5,232.00' },
    { flag: '🇦🇪', code: 'AED', symbol: 'د.إ', balance: '12,500.00', equivalent: '≈ $3,403.00' },
    { flag: '🇳🇬', code: 'NGN', symbol: '₦', balance: '2,800,000', equivalent: '≈ $1,615.00' },
  ];

  const transactions = [
    { icon: '↗️', name: 'Sent to Ahmed K.', sub: 'External transfer', amount: '-$1,200.00', green: false, date: 'Apr 26, 2026' },
    { icon: '💰', name: 'Deposit', sub: 'Bank transfer — Chase', amount: '+$5,000.00', green: true, date: 'Apr 25, 2026' },
    { icon: '🔄', name: 'EUR → USD', sub: 'Currency conversion', amount: '+$2,180.00', green: true, date: 'Apr 24, 2026' },
    { icon: '↗️', name: 'Sent to Mia W.', sub: 'Internal transfer', amount: '-$350.00', green: false, date: 'Apr 23, 2026' },
    { icon: '💰', name: 'Received from FAVA Earn', sub: 'Payout', amount: '+$400.00', green: true, date: 'Apr 22, 2026' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="page-title">Wallet</div>
          <div className="page-subtitle">Multi-currency accounts</div>
        </div>
      </div>

      <div className="card" style={{ textAlign: 'center' }}>
        <div className="balance-label">Total Balance</div>
        <div className="balance-big">$25,450.00</div>
        <div className="balance-change" style={{ color: 'var(--text2)' }}>Across 4 currencies</div>
      </div>

      <div className="quick-actions">
        <div className="quick-action" onClick={() => navigate('/send')}>
          <div className="quick-action-icon">↗️</div>
          <div className="quick-action-label">Send</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">↙️</div>
          <div className="quick-action-label">Receive</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">🔄</div>
          <div className="quick-action-label">Convert</div>
        </div>
        <div className="quick-action">
          <div className="quick-action-icon">➕</div>
          <div className="quick-action-label">Add Money</div>
        </div>
      </div>

      <div className="section-title">Accounts</div>
      {currencies.map((c) => (
        <div className="card" key={c.code} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
          <div style={{ fontSize: 28 }}>{c.flag}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{c.code}</div>
            {c.equivalent && <div style={{ fontSize: 12, color: 'var(--text2)' }}>{c.equivalent}</div>}
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{c.symbol}{c.balance}</div>
          </div>
        </div>
      ))}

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
              <div className={`list-amount ${t.green ? 'green' : 'red'}`}>{t.amount}</div>
              <div className="list-change" style={{ color: 'var(--text3)' }}>{t.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
