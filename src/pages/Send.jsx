import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Send() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('internal');
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [currency, setCurrency] = useState('USD');

  const currencies = ['USD', 'EUR', 'AED', 'NGN', 'GBP'];

  const recentRecipients = [
    { initials: 'AK', name: 'Ahmed K.' },
    { initials: 'MW', name: 'Mia W.' },
    { initials: 'JD', name: 'John D.' },
    { initials: 'SL', name: 'Sara L.' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div style={{ cursor: 'pointer', fontSize: 20 }} onClick={() => navigate(-1)}>←</div>
        <div className="page-title">Send Money</div>
        <div style={{ width: 20 }} />
      </div>

      <div className="tabs">
        <div className={`tab ${activeTab === 'internal' ? 'active' : ''}`} onClick={() => setActiveTab('internal')}>Internal</div>
        <div className={`tab ${activeTab === 'external' ? 'active' : ''}`} onClick={() => setActiveTab('external')}>External</div>
      </div>

      <div className="section-title" style={{ marginTop: 8 }}>Recent</div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 20, overflowX: 'auto' }}>
        {recentRecipients.map((r) => (
          <div key={r.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }} onClick={() => setRecipient(r.name)}>
            <div className="avatar" style={{ width: 44, height: 44, fontSize: 14 }}>{r.initials}</div>
            <div style={{ fontSize: 11, color: 'var(--text2)' }}>{r.name}</div>
          </div>
        ))}
      </div>

      <div className="input-group">
        <div className="input-label">Recipient</div>
        <input
          className="input"
          placeholder={activeTab === 'internal' ? 'Username or email' : 'IBAN or account number'}
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
        />
      </div>

      <div className="input-group">
        <div className="input-label">Amount</div>
        <div style={{ position: 'relative' }}>
          <input
            className="input"
            placeholder="0.00"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ paddingRight: 80 }}
          />
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            style={{
              position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
              background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8,
              color: 'var(--text)', padding: '6px 10px', fontSize: 13, outline: 'none'
            }}
          >
            {currencies.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {activeTab === 'external' && (
        <div className="input-group">
          <div className="input-label">Reference</div>
          <input className="input" placeholder="Payment reference (optional)" />
        </div>
      )}

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', padding: 16 }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>Transfer fee</div>
          <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>
            {activeTab === 'internal' ? 'Free for internal transfers' : 'Standard rate'}
          </div>
        </div>
        <div style={{ fontSize: 17, fontWeight: 600 }}>
          {activeTab === 'internal' ? '$0.00' : '$2.50'}
        </div>
      </div>

      {amount && (
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', padding: 16 }}>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>Total</div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>
            ${(parseFloat(amount || 0) + (activeTab === 'external' ? 2.50 : 0)).toFixed(2)}
          </div>
        </div>
      )}

      <div style={{ marginTop: 8 }}>
        <button className="btn btn-primary">Send {currency}</button>
      </div>

      <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'var(--text3)' }}>
        Available balance: $15,200.00 USD
      </div>
    </div>
  );
}
