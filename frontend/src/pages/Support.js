import React, { useState, useEffect } from 'react';
import { Plus, X, ChevronRight, Clock, CheckCircle, AlertCircle, Loader2, Trash2, RefreshCw } from 'lucide-react';
import { api } from '../lib/api';

const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const CATEGORIES = ['General', 'Technical', 'Transaction', 'Account', 'Fraud', 'Loans'];

const statusConfig = {
  Open: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', icon: AlertCircle },
  'In Progress': { color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', icon: Loader2 },
  Resolved: { color: '#10b981', bg: 'rgba(16,185,129,0.1)', icon: CheckCircle },
};

const priorityConfig = {
  Low: { color: '#8899bb' },
  Medium: { color: '#f59e0b' },
  High: { color: '#ef4444' },
  Critical: { color: '#ef4444' },
};

function Badge({ status }) {
  const cfg = statusConfig[status] || statusConfig.Open;
  const Icon = cfg.icon;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: cfg.bg, color: cfg.color,
      borderRadius: 20, padding: '3px 10px',
      fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
    }}>
      <Icon size={11} strokeWidth={2} />
      {status}
    </span>
  );
}

function TicketForm({ onSubmit, onClose, loading }) {
  const [form, setForm] = useState({ subject: '', category: 'General', priority: 'Medium', message: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 20,
    }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border-bright)',
        borderRadius: 20, padding: 32, width: '100%', maxWidth: 540,
        animation: 'fadeUp 0.3s ease',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: 1, textTransform: 'uppercase' }}>NEW TICKET</p>
            <h2 style={{ fontWeight: 700, fontSize: 20, marginTop: 2 }}>Submit a Request</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <label style={labelStyle}>
            <span style={labelTextStyle}>Subject *</span>
            <input
              value={form.subject} onChange={e => set('subject', e.target.value)}
              placeholder="Brief description of your issue"
              style={inputStyle}
            />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <label style={labelStyle}>
              <span style={labelTextStyle}>Category</span>
              <select value={form.category} onChange={e => set('category', e.target.value)} style={inputStyle}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label style={labelStyle}>
              <span style={labelTextStyle}>Priority</span>
              <select value={form.priority} onChange={e => set('priority', e.target.value)} style={inputStyle}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
            </label>
          </div>

          <label style={labelStyle}>
            <span style={labelTextStyle}>Message *</span>
            <textarea
              value={form.message} onChange={e => set('message', e.target.value)}
              placeholder="Describe your issue in detail..."
              rows={4}
              style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
            />
          </label>

          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button onClick={onClose} style={{
              flex: 1, padding: '12px', borderRadius: 10,
              background: 'transparent', border: '1px solid var(--border)',
              color: 'var(--text-secondary)', fontFamily: 'var(--font-display)',
              fontWeight: 600, fontSize: 14, cursor: 'pointer',
            }}>Cancel</button>
            <button
              disabled={loading || !form.subject || !form.message}
              onClick={() => onSubmit(form)}
              style={{
                flex: 2, padding: '12px', borderRadius: 10,
                background: form.subject && form.message ? 'var(--accent)' : 'var(--border)',
                border: 'none', color: '#fff',
                fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14,
                cursor: form.subject && form.message ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 0.2s',
              }}>
              {loading ? <><Loader2 size={14} /> Submitting...</> : 'Submit Ticket'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle = { display: 'flex', flexDirection: 'column', gap: 6 };
const labelTextStyle = { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: 1, textTransform: 'uppercase' };
const inputStyle = {
  background: 'var(--bg-secondary)', border: '1px solid var(--border)',
  borderRadius: 10, padding: '10px 14px',
  color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 14,
  outline: 'none', transition: 'border-color 0.2s', width: '100%',
};

export default function Support() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.getTickets();
      setTickets(res.data || []);
    } catch (e) {
      showToast('Could not load tickets. Is the backend running?', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (form) => {
    setSubmitting(true);
    try {
      const res = await api.createTicket(form);
      setTickets(t => [res.data, ...t]);
      setShowForm(false);
      showToast('Ticket submitted successfully!');
    } catch {
      showToast('Failed to submit ticket.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteTicket(id);
      setTickets(t => t.filter(tk => tk.id !== id));
      if (selected?.id === id) setSelected(null);
      showToast('Ticket deleted.');
    } catch {
      showToast('Failed to delete.', 'error');
    }
  };

  const filtered = filter === 'All' ? tickets : tickets.filter(t => t.status === filter);
  const counts = { All: tickets.length, Open: 0, 'In Progress': 0, Resolved: 0 };
  tickets.forEach(t => { if (counts[t.status] !== undefined) counts[t.status]++; });

  return (
    <div style={{ padding: '32px 32px 48px', maxWidth: 1100, position: 'relative' }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 24, right: 24, zIndex: 999,
          background: toast.type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
          border: `1px solid ${toast.type === 'error' ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)'}`,
          color: toast.type === 'error' ? 'var(--accent-red)' : 'var(--accent-green)',
          borderRadius: 12, padding: '12px 20px',
          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14,
          animation: 'fadeUp 0.3s ease',
        }}>{toast.msg}</div>
      )}

      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>
            NEXUS BANK / CUSTOMER SUPPORT
          </p>
          <h1 style={{ fontWeight: 800, fontSize: 28 }}>Support Tickets</h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={load} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 16px', color: 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
            <RefreshCw size={14} /> Refresh
          </button>
          <button onClick={() => setShowForm(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--accent)', border: 'none', borderRadius: 10, padding: '10px 18px', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 0 20px var(--accent-glow)' }}>
            <Plus size={15} strokeWidth={2.5} /> New Ticket
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="fade-up fade-up-delay-1" style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
        {['All', 'Open', 'In Progress', 'Resolved'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '7px 16px', borderRadius: 20, border: '1px solid',
            borderColor: filter === f ? 'var(--accent)' : 'var(--border)',
            background: filter === f ? 'var(--accent-glow)' : 'transparent',
            color: filter === f ? 'var(--accent)' : 'var(--text-muted)',
            fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13,
            cursor: 'pointer', transition: 'all 0.2s',
          }}>
            {f} <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.8 }}>({counts[f] ?? 0})</span>
          </button>
        ))}
      </div>

      {/* Main area */}
      <div className="fade-up fade-up-delay-2" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {/* Ticket list */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 90, borderRadius: 14 }} />
            ))
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--bg-card)', borderRadius: 16, border: '1px solid var(--border)' }}>
              <p style={{ fontSize: 36, marginBottom: 12 }}>🎫</p>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>No tickets found</p>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>Submit a new ticket to get support</p>
            </div>
          ) : filtered.map(tk => (
            <div key={tk.id} onClick={() => setSelected(selected?.id === tk.id ? null : tk)} style={{
              background: selected?.id === tk.id ? 'var(--bg-card-hover)' : 'var(--bg-card)',
              border: `1px solid ${selected?.id === tk.id ? 'var(--border-bright)' : 'var(--border)'}`,
              borderRadius: 14, padding: '16px 18px',
              cursor: 'pointer', transition: 'all 0.2s',
              display: 'flex', alignItems: 'center', gap: 14,
            }}
              onMouseEnter={e => { if (selected?.id !== tk.id) { e.currentTarget.style.borderColor = 'var(--border-bright)'; e.currentTarget.style.transform = 'translateX(2px)'; } }}
              onMouseLeave={e => { if (selected?.id !== tk.id) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; } }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{tk.id}</span>
                  <Badge status={tk.status} />
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: 10,
                    color: priorityConfig[tk.priority]?.color || 'var(--text-muted)',
                    textTransform: 'uppercase', letterSpacing: 1,
                  }}>● {tk.priority}</span>
                </div>
                <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tk.subject}</p>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{tk.category}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={10} /> {new Date(tk.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={e => { e.stopPropagation(); handleDelete(tk.id); }} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 6, borderRadius: 6, transition: 'color 0.15s', display: 'flex' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-red)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Trash2 size={14} />
                </button>
                <ChevronRight size={16} color="var(--text-muted)" style={{ transition: 'transform 0.2s', transform: selected?.id === tk.id ? 'rotate(90deg)' : 'none' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Ticket detail */}
        {selected && (
          <div style={{
            width: 300, flexShrink: 0,
            background: 'var(--bg-card)', border: '1px solid var(--border-bright)',
            borderRadius: 16, padding: 20,
            animation: 'fadeUp 0.25s ease',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)', fontWeight: 500 }}>{selected.id}</span>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>
            <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, lineHeight: 1.4 }}>{selected.subject}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {[
                { label: 'Status', value: <Badge status={selected.status} /> },
                { label: 'Category', value: selected.category },
                { label: 'Priority', value: <span style={{ color: priorityConfig[selected.priority]?.color }}>{selected.priority}</span> },
                { label: 'Created', value: new Date(selected.createdAt).toLocaleString() },
                { label: 'Updated', value: new Date(selected.updatedAt).toLocaleString() },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', textAlign: 'right' }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ background: 'var(--bg-secondary)', borderRadius: 10, padding: 12, marginBottom: 16 }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>Message</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{selected.message}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 }}>Update Status</p>
              {['Open', 'In Progress', 'Resolved'].map(s => (
                <button key={s} onClick={async () => {
                  try {
                    const res = await api.updateTicket(selected.id, { status: s });
                    setTickets(t => t.map(tk => tk.id === selected.id ? res.data : tk));
                    setSelected(res.data);
                    showToast(`Status updated to ${s}`);
                  } catch { showToast('Update failed.', 'error'); }
                }} style={{
                  padding: '8px 12px', borderRadius: 8, cursor: 'pointer',
                  background: selected.status === s ? statusConfig[s]?.bg : 'var(--bg-secondary)',
                  border: `1px solid ${selected.status === s ? statusConfig[s]?.color : 'var(--border)'}`,
                  color: selected.status === s ? statusConfig[s]?.color : 'var(--text-secondary)',
                  fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12,
                  transition: 'all 0.15s', textAlign: 'left',
                }}>{s}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {showForm && <TicketForm onSubmit={handleSubmit} onClose={() => setShowForm(false)} loading={submitting} />}
    </div>
  );
}
