import React from 'react';

function ComingSoon({ title, icon }) {
  return (
    <div style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 64px)' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>{icon}</div>
        <h1 style={{ fontWeight: 800, fontSize: 24, marginBottom: 8 }}>{title}</h1>
        <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>Coming soon — under construction</p>
      </div>
    </div>
  );
}

export function Cards() { return <ComingSoon title="Cards & Payments" icon="💳" />; }
export function Alerts() { return <ComingSoon title="Alerts & Notifications" icon="🔔" />; }
export function Settings() { return <ComingSoon title="Settings" icon="⚙️" />; }
