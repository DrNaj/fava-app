import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [twoFA, setTwoFA] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const menuItems = [
    { icon: '👤', label: 'Personal Info', type: 'arrow' },
    { icon: '🔒', label: 'Security', type: 'arrow' },
    { icon: '🛡️', label: '2FA', type: 'toggle', key: 'twoFA' },
    { icon: '🔔', label: 'Notifications', type: 'toggle', key: 'notifications' },
    { icon: '🔐', label: 'Privacy', type: 'arrow' },
    { icon: '❓', label: 'Help & Support', type: 'arrow' },
    { icon: '🚪', label: 'Logout', type: 'arrow', danger: true },
  ];

  const toggles = { twoFA, notifications };
  const setters = { twoFA: setTwoFA, notifications: setNotifications };

  return (
    <div className="page">
      <div className="page-header">
        <div style={{ cursor: 'pointer', fontSize: 20 }} onClick={() => navigate(-1)}>←</div>
        <div className="page-title">Profile</div>
        <div style={{ width: 20 }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <div className="avatar" style={{ width: 72, height: 72, fontSize: 28, marginBottom: 12 }}>NJ</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>Naj</div>
        <div style={{ fontSize: 14, color: 'var(--text2)', marginTop: 2 }}>naj@fava.com</div>
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>KYC</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>Verified ✅</div>
        </div>
        <div style={{ width: 1, background: 'var(--border)' }} />
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Tier</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4, color: 'var(--gold)' }}>⭐ Gold</div>
        </div>
        <div style={{ width: 1, background: 'var(--border)' }} />
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Member</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>Jan 2025</div>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {menuItems.map((item, i) => (
          <div
            key={i}
            className={item.type === 'toggle' ? 'toggle-row' : 'list-item'}
            style={{
              padding: '16px 20px',
              cursor: item.type === 'arrow' ? 'pointer' : 'default',
              ...(item.danger ? { color: 'var(--red)' } : {}),
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span style={{ fontSize: 15, fontWeight: 500, color: item.danger ? 'var(--red)' : 'var(--text)' }}>{item.label}</span>
            </div>
            {item.type === 'toggle' ? (
              <div
                className={`toggle ${toggles[item.key] ? 'on' : ''}`}
                onClick={() => setters[item.key](!toggles[item.key])}
              />
            ) : (
              <span style={{ color: item.danger ? 'var(--red)' : 'var(--text3)', fontSize: 16 }}>›</span>
            )}
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: 'var(--text3)' }}>
        FAVA Capital v2.4.0
      </div>
    </div>
  );
}
