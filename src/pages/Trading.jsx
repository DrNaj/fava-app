import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Trading() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('simple');
  const [side, setSide] = useState('buy');
  const [leverage, setLeverage] = useState(10);

  const positions = [
    { pair: 'BTC/USD', side: 'Long', entry: '$76,400', current: '$77,800', pnl: '+$340.00', pnlPct: '+2.1%', green: true, size: '0.05 BTC' },
    { pair: 'EUR/USD', side: 'Short', entry: '1.0892', current: '1.0937', pnl: '-$45.00', pnlPct: '-0.4%', green: false, size: '10,000 EUR' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Trading</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span className="tag tag-green">P&L +$295</span>
        </div>
      </div>

      <div className="tabs">
        <div className={`tab ${mode === 'simple' ? 'active' : ''}`} onClick={() => setMode('simple')}>Simple</div>
        <div className={`tab ${mode === 'pro' ? 'active' : ''}`} onClick={() => setMode('pro')}>Pro</div>
      </div>

      {mode === 'simple' ? (
        <>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>BTC / USD</div>
            <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0' }}>$77,800.00</div>
            <div className="green" style={{ fontSize: 14 }}>↑ +$920.00 (1.2%) today</div>
          </div>

          <div className="tabs" style={{ marginBottom: 12 }}>
            <div className={`tab ${side === 'buy' ? 'active' : ''}`} onClick={() => setSide('buy')} style={side === 'buy' ? { background: 'rgba(0,212,170,0.2)', color: 'var(--green)' } : {}}>Buy</div>
            <div className={`tab ${side === 'sell' ? 'active' : ''}`} onClick={() => setSide('sell')} style={side === 'sell' ? { background: 'rgba(255,71,87,0.2)', color: 'var(--red)' } : {}}>Sell</div>
          </div>

          <div className="input-group">
            <div className="input-label">Amount (USD)</div>
            <input className="input" placeholder="0.00" type="number" />
          </div>

          <div className="card" style={{ display: 'flex', justifyContent: 'space-around', padding: 12 }}>
            {['$100', '$500', '$1,000', '$5,000'].map((a) => (
              <div key={a} style={{ padding: '6px 12px', background: 'var(--bg3)', borderRadius: 8, fontSize: 13, cursor: 'pointer' }}>{a}</div>
            ))}
          </div>

          <button className={`btn ${side === 'buy' ? 'btn-green' : 'btn-red'}`} style={{ marginTop: 8 }}>
            {side === 'buy' ? 'Buy BTC' : 'Sell BTC'}
          </button>
        </>
      ) : (
        <>
          <div className="chart-placeholder">
            <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 24, fontWeight: 700 }}>BTC/USD</span>
              <span style={{ fontSize: 14, color: 'var(--text2)' }}>$77,800.00</span>
              <span className="green" style={{ fontSize: 12 }}>+1.2%</span>
            </div>
          </div>

          <div className="tabs" style={{ marginBottom: 12 }}>
            <div className={`tab ${side === 'buy' ? 'active' : ''}`} onClick={() => setSide('buy')} style={side === 'buy' ? { background: 'rgba(0,212,170,0.2)', color: 'var(--green)' } : {}}>Long</div>
            <div className={`tab ${side === 'sell' ? 'active' : ''}`} onClick={() => setSide('sell')} style={side === 'sell' ? { background: 'rgba(255,71,87,0.2)', color: 'var(--red)' } : {}}>Short</div>
          </div>

          <div className="input-group">
            <div className="input-label">Leverage: {leverage}x</div>
            <input
              type="range" min="1" max="100" value={leverage}
              onChange={(e) => setLeverage(e.target.value)}
              style={{ width: '100%', accentColor: 'var(--green)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>
              <span>1x</span><span>25x</span><span>50x</span><span>100x</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="input-group">
              <div className="input-label">Position Size</div>
              <input className="input" placeholder="0.00 USD" type="number" />
            </div>
            <div className="input-group">
              <div className="input-label">Margin</div>
              <input className="input" placeholder="—" disabled style={{ opacity: 0.5 }} />
            </div>
            <div className="input-group">
              <div className="input-label">Take Profit</div>
              <input className="input" placeholder="TP Price" type="number" />
            </div>
            <div className="input-group">
              <div className="input-label">Stop Loss</div>
              <input className="input" placeholder="SL Price" type="number" />
            </div>
          </div>

          <button className={`btn ${side === 'buy' ? 'btn-green' : 'btn-red'}`}>
            {side === 'buy' ? 'Open Long' : 'Open Short'}
          </button>
        </>
      )}

      <div className="section-title">Open Positions</div>
      <div className="card" style={{ padding: 0 }}>
        {positions.map((p, i) => (
          <div className="list-item" key={i} style={{ padding: '14px 20px' }}>
            <div className="list-icon" style={{ background: p.green ? 'rgba(0,212,170,0.15)' : 'rgba(255,71,87,0.15)' }}>
              {p.green ? '📈' : '📉'}
            </div>
            <div className="list-info">
              <div className="list-name">{p.pair} <span className={`tag ${p.green ? 'tag-green' : 'tag-red'}`} style={{ marginLeft: 6 }}>{p.side}</span></div>
              <div className="list-sub">{p.size} · Entry {p.entry}</div>
            </div>
            <div className="list-right">
              <div className={`list-amount ${p.green ? 'green' : 'red'}`}>{p.pnl}</div>
              <div className={`list-change ${p.green ? 'green' : 'red'}`}>{p.pnlPct}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-title">24h Stats</div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Volume</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>$2.1M</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Trades</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>847</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>P&L</div>
          <div style={{ fontSize: 16, fontWeight: 700 }} className="green">+$295</div>
        </div>
      </div>
    </div>
  );
}
