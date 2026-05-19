import React, { useState, useEffect } from 'react';
// ─── PERSISTENT STORAGE HELPERS ───────────────────────────────────────────────
const store = {
  async get(key) {
    try {
      const r = await window.storage.get(key);
      return r ? JSON.parse(r.value) : null;
    } catch {
      return null;
    }
  },
  async set(key, val) {
    try {
      await window.storage.set(key, JSON.stringify(val));
    } catch {}
  },
};

// ─── INITIAL DATA ──────────────────────────────────────────────────────────────
const INIT_MEMBERS = [
  {
    id: 1,
    name: 'Rahul Sharma',
    plan: 'Powerbuilding',
    amount: 3500,
    joined: '2024-01-15',
    status: 'active',
    phone: '9876543210',
    goal: 'Strength',
    attendance: 22,
  },
  {
    id: 2,
    name: 'Priya Mehta',
    plan: 'Fat Loss',
    amount: 4000,
    joined: '2024-02-01',
    status: 'active',
    phone: '9123456789',
    goal: 'Weight Loss',
    attendance: 18,
  },
  {
    id: 3,
    name: 'Arjun Patel',
    plan: 'General',
    amount: 1800,
    joined: '2024-01-20',
    status: 'active',
    phone: '9988776655',
    goal: 'Fitness',
    attendance: 15,
  },
  {
    id: 4,
    name: 'Sneha Joshi',
    plan: 'PT Package',
    amount: 8000,
    joined: '2024-03-01',
    status: 'active',
    phone: '9011223344',
    goal: 'Muscle Gain',
    attendance: 25,
  },
  {
    id: 5,
    name: 'Vikram Rao',
    plan: 'General',
    amount: 1800,
    joined: '2023-12-10',
    status: 'expired',
    phone: '9765432100',
    goal: 'Fitness',
    attendance: 5,
  },
];

const INIT_LEADS = [
  {
    id: 1,
    name: 'Amit Verma',
    phone: '9800001111',
    source: 'Instagram',
    interest: 'Powerbuilding',
    status: 'hot',
    date: '2024-05-10',
    notes: 'Very interested, wants to start next week',
  },
  {
    id: 2,
    name: 'Kavya Singh',
    phone: '9900002222',
    source: 'Walk-in',
    interest: 'Fat Loss',
    status: 'warm',
    date: '2024-05-12',
    notes: 'Asked about timings',
  },
  {
    id: 3,
    name: 'Rohan Desai',
    phone: '9700003333',
    source: 'Referral',
    interest: 'PT Package',
    status: 'hot',
    date: '2024-05-14',
    notes: 'Referred by Rahul Sharma',
  },
  {
    id: 4,
    name: 'Meena Kumar',
    phone: '9600004444',
    source: 'Facebook',
    interest: 'General',
    status: 'cold',
    date: '2024-05-08',
    notes: 'Price sensitive',
  },
];

const INIT_ATTENDANCE = [];

const PLANS = [
  'General',
  'Powerbuilding',
  'Fat Loss',
  'PT Package',
  'Online Coaching',
];
const SOURCES = [
  'Instagram',
  'Facebook',
  'Walk-in',
  'Referral',
  'Google',
  'WhatsApp',
];
const GOALS = [
  'Strength',
  'Weight Loss',
  'Muscle Gain',
  'Fitness',
  'Athletics',
];

// ─── STYLES ───────────────────────────────────────────────────────────────────
const G = {
  gold: '#D4A017',
  red: '#C0392B',
  dark: '#0A0A0A',
  dark2: '#111',
  dark3: '#1A1A1A',
  border: '#252525',
  text: '#E0E0E0',
  muted: '#777',
  green: '#27AE60',
  blue: '#2980B9',
};

const css = {
  app: {
    fontFamily: "'Barlow', sans-serif",
    background: G.dark,
    color: G.text,
    minHeight: '100vh',
    fontSize: 14,
  },
  sidebar: {
    width: 220,
    background: G.dark2,
    borderRight: `1px solid ${G.border}`,
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    zIndex: 100,
  },
  main: {
    marginLeft: 220,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  topbar: {
    background: G.dark2,
    borderBottom: `1px solid ${G.border}`,
    padding: '14px 28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: { padding: '28px', flex: 1 },
  card: {
    background: G.dark3,
    border: `1px solid ${G.border}`,
    borderRadius: 2,
    padding: '20px 22px',
  },
  btn: {
    background: G.gold,
    color: '#000',
    border: 'none',
    padding: '9px 18px',
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    letterSpacing: 1,
    fontSize: 13,
    textTransform: 'uppercase',
    cursor: 'pointer',
    borderRadius: 1,
  },
  btnRed: {
    background: G.red,
    color: '#fff',
    border: 'none',
    padding: '7px 14px',
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
    cursor: 'pointer',
    borderRadius: 1,
  },
  btnGhost: {
    background: 'transparent',
    color: G.muted,
    border: `1px solid ${G.border}`,
    padding: '7px 14px',
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 600,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
    cursor: 'pointer',
    borderRadius: 1,
  },
  input: {
    background: '#0f0f0f',
    border: `1px solid ${G.border}`,
    color: G.text,
    padding: '9px 12px',
    fontSize: 13,
    width: '100%',
    fontFamily: "'Barlow', sans-serif",
    borderRadius: 1,
    outline: 'none',
  },
  select: {
    background: '#0f0f0f',
    border: `1px solid ${G.border}`,
    color: G.text,
    padding: '9px 12px',
    fontSize: 13,
    width: '100%',
    fontFamily: "'Barlow', sans-serif",
    borderRadius: 1,
    outline: 'none',
  },
  label: {
    fontSize: 11,
    letterSpacing: 2,
    color: G.muted,
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: 6,
    fontFamily: "'Barlow Condensed', sans-serif",
  },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  th: {
    textAlign: 'left',
    padding: '10px 14px',
    borderBottom: `1px solid ${G.border}`,
    color: G.gold,
    fontSize: 11,
    letterSpacing: 2,
    fontFamily: "'Barlow Condensed', sans-serif",
    textTransform: 'uppercase',
    fontWeight: 600,
  },
  td: {
    padding: '11px 14px',
    borderBottom: `1px solid #191919`,
    color: '#bbb',
    verticalAlign: 'middle',
  },
  modal: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.85)',
    zIndex: 999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBox: {
    background: G.dark2,
    border: `1px solid ${G.border}`,
    padding: '32px',
    width: '100%',
    maxWidth: 480,
    maxHeight: '90vh',
    overflowY: 'auto',
  },
};

// ─── BADGE ─────────────────────────────────────────────────────────────────────
function Badge({ v }) {
  const colors = {
    active: G.green,
    expired: G.red,
    hot: G.red,
    warm: G.gold,
    cold: G.muted,
    'PT Package': G.red,
    Powerbuilding: G.gold,
    'Fat Loss': G.green,
    General: G.blue,
    'Online Coaching': '#9B59B6',
  };
  const c = colors[v] || G.muted;
  return (
    <span
      style={{
        fontSize: 10,
        padding: '3px 9px',
        border: `1px solid ${c}`,
        color: c,
        fontFamily: "'Barlow Condensed'",
        letterSpacing: 1,
        textTransform: 'uppercase',
      }}
    >
      {v}
    </span>
  );
}

// ─── STAT CARD ─────────────────────────────────────────────────────────────────
function Stat({ label, value, sub, accent }) {
  return (
    <div style={{ ...css.card, borderLeft: `3px solid ${accent || G.gold}` }}>
      <div
        style={{
          fontSize: 11,
          letterSpacing: 2,
          color: G.muted,
          textTransform: 'uppercase',
          fontFamily: "'Barlow Condensed'",
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: 38,
          color: accent || G.gold,
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 12, color: G.muted, marginTop: 6 }}>{sub}</div>
      )}
    </div>
  );
}

// ─── FORM FIELD ────────────────────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={css.label}>{label}</label>
      {children}
    </div>
  );
}

// ─── MODAL ─────────────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  return (
    <div style={css.modal} onClick={onClose}>
      <div style={css.modalBox} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue'",
              fontSize: 24,
              letterSpacing: 2,
              color: '#fff',
            }}
          >
            {title}
          </div>
          <button
            onClick={onClose}
            style={{ ...css.btnGhost, padding: '4px 10px' }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD VIEW
// ═══════════════════════════════════════════════════════════════════════════════
function Dashboard({ members, leads, attendance }) {
  const activeMembers = members.filter((m) => m.status === 'active');
  const totalRevenue = members
    .filter((m) => m.status === 'active')
    .reduce((s, m) => s + m.amount, 0);
  const hotLeads = leads.filter((l) => l.status === 'hot').length;
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAtt = attendance.filter((a) => a.date === todayStr).length;

  const planBreakdown = PLANS.map((p) => ({
    plan: p,
    count: members.filter((m) => m.plan === p && m.status === 'active').length,
  })).filter((x) => x.count > 0);

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontFamily: "'Bebas Neue'",
            fontSize: 32,
            letterSpacing: 3,
            color: '#fff',
          }}
        >
          COMMAND CENTER
        </div>
        <div
          style={{
            fontSize: 12,
            color: G.muted,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          PB Powerbuilding · Live Overview
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))',
          gap: 16,
          marginBottom: 28,
        }}
      >
        <Stat
          label="Active Members"
          value={activeMembers.length}
          sub="Total enrolled"
          accent={G.gold}
        />
        <Stat
          label="Monthly Revenue"
          value={`₹${(totalRevenue / 1000).toFixed(1)}K`}
          sub="Current MRR"
          accent={G.green}
        />
        <Stat
          label="Hot Leads"
          value={hotLeads}
          sub="Ready to convert"
          accent={G.red}
        />
        <Stat
          label="Today's Check-ins"
          value={todayAtt}
          sub={`${new Date().toDateString()}`}
          accent={G.blue}
        />
        <Stat
          label="Total Leads"
          value={leads.length}
          sub="In pipeline"
          accent="#9B59B6"
        />
        <Stat
          label="Expired"
          value={members.filter((m) => m.status === 'expired').length}
          sub="Need renewal call"
          accent={G.red}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Plan Breakdown */}
        <div style={css.card}>
          <div
            style={{
              fontFamily: "'Barlow Condensed'",
              fontSize: 12,
              letterSpacing: 2,
              color: G.gold,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Active Members by Plan
          </div>
          {planBreakdown.map((p) => (
            <div
              key={p.plan}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 12,
              }}
            >
              <div style={{ flex: 1, fontSize: 13, color: '#ccc' }}>
                {p.plan}
              </div>
              <div
                style={{
                  flex: 2,
                  background: '#111',
                  height: 8,
                  borderRadius: 1,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${Math.min(
                      100,
                      (p.count / activeMembers.length) * 100
                    )}%`,
                    height: '100%',
                    background: G.gold,
                  }}
                />
              </div>
              <div
                style={{
                  width: 24,
                  textAlign: 'right',
                  fontSize: 13,
                  color: G.gold,
                  fontFamily: "'Bebas Neue'",
                  fontSize: 18,
                }}
              >
                {p.count}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div style={css.card}>
          <div
            style={{
              fontFamily: "'Barlow Condensed'",
              fontSize: 12,
              letterSpacing: 2,
              color: G.gold,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Recent Members
          </div>
          {members
            .slice(-5)
            .reverse()
            .map((m) => (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 10,
                  marginBottom: 10,
                  borderBottom: `1px solid ${G.border}`,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, color: '#e0e0e0' }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: G.muted }}>{m.plan}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Badge v={m.status} />
                  <div style={{ fontSize: 12, color: G.gold, marginTop: 4 }}>
                    ₹{m.amount}/mo
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Hot Leads */}
        <div style={css.card}>
          <div
            style={{
              fontFamily: "'Barlow Condensed'",
              fontSize: 12,
              letterSpacing: 2,
              color: G.red,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            🔥 Hot Leads — Action Required
          </div>
          {leads
            .filter((l) => l.status === 'hot')
            .map((l) => (
              <div
                key={l.id}
                style={{
                  paddingBottom: 10,
                  marginBottom: 10,
                  borderBottom: `1px solid ${G.border}`,
                }}
              >
                <div
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <div style={{ fontSize: 13, color: '#e0e0e0' }}>{l.name}</div>
                  <div style={{ fontSize: 12, color: G.muted }}>{l.phone}</div>
                </div>
                <div style={{ fontSize: 11, color: G.muted, marginTop: 3 }}>
                  {l.interest} · via {l.source}
                </div>
              </div>
            ))}
        </div>

        {/* Revenue Insight */}
        <div style={css.card}>
          <div
            style={{
              fontFamily: "'Barlow Condensed'",
              fontSize: 12,
              letterSpacing: 2,
              color: G.gold,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Revenue Breakdown
          </div>
          {planBreakdown.map((p) => {
            const rev = members
              .filter((m) => m.plan === p.plan && m.status === 'active')
              .reduce((s, m) => s + m.amount, 0);
            return (
              <div
                key={p.plan}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}
              >
                <div style={{ fontSize: 13, color: '#ccc' }}>{p.plan}</div>
                <div
                  style={{
                    fontSize: 13,
                    color: G.green,
                    fontFamily: "'Bebas Neue'",
                    fontSize: 18,
                  }}
                >
                  ₹{rev.toLocaleString()}
                </div>
              </div>
            );
          })}
          <div
            style={{
              borderTop: `1px solid ${G.border}`,
              paddingTop: 10,
              marginTop: 6,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                fontFamily: "'Barlow Condensed'",
                fontSize: 13,
                letterSpacing: 1,
                color: '#fff',
                textTransform: 'uppercase',
              }}
            >
              Total MRR
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue'",
                fontSize: 24,
                color: G.gold,
              }}
            >
              ₹{totalRevenue.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MEMBERS VIEW
// ═══════════════════════════════════════════════════════════════════════════════
function Members({ members, setMembers }) {
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    plan: 'General',
    amount: '',
    joined: new Date().toISOString().split('T')[0],
    status: 'active',
    goal: 'Fitness',
  });

  const filtered = members.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.phone.includes(search);
    const matchFilter =
      filter === 'all' || m.status === filter || m.plan === filter;
    return matchSearch && matchFilter;
  });

  const addMember = () => {
    if (!form.name || !form.phone) return;
    const newM = {
      ...form,
      id: Date.now(),
      amount: Number(form.amount) || 1800,
      attendance: 0,
    };
    setMembers((prev) => [...prev, newM]);
    setModal(false);
    setForm({
      name: '',
      phone: '',
      plan: 'General',
      amount: '',
      joined: new Date().toISOString().split('T')[0],
      status: 'active',
      goal: 'Fitness',
    });
  };

  const toggleStatus = (id) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === 'active' ? 'expired' : 'active' }
          : m
      )
    );
  };

  const deleteMember = (id) => {
    if (window.confirm('Delete this member?'))
      setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Bebas Neue'",
              fontSize: 32,
              letterSpacing: 3,
              color: '#fff',
            }}
          >
            MEMBERS
          </div>
          <div
            style={{
              fontSize: 12,
              color: G.muted,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            {members.filter((m) => m.status === 'active').length} Active ·{' '}
            {members.filter((m) => m.status === 'expired').length} Expired
          </div>
        </div>
        <button style={css.btn} onClick={() => setModal(true)}>
          + Add Member
        </button>
      </div>

      <div
        style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}
      >
        <input
          style={{ ...css.input, maxWidth: 260 }}
          placeholder="Search name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          style={{ ...css.select, width: 'auto' }}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Members</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          {PLANS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div style={{ ...css.card, padding: 0, overflowX: 'auto' }}>
        <table style={css.table}>
          <thead>
            <tr>
              {[
                'Name',
                'Phone',
                'Plan',
                'Amount',
                'Joined',
                'Attendance',
                'Status',
                'Actions',
              ].map((h) => (
                <th key={h} style={css.th}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr key={m.id} style={{ cursor: 'pointer' }}>
                <td style={{ ...css.td, color: '#fff', fontWeight: 500 }}>
                  {m.name}
                </td>
                <td style={css.td}>{m.phone}</td>
                <td style={css.td}>
                  <Badge v={m.plan} />
                </td>
                <td
                  style={{
                    ...css.td,
                    color: G.gold,
                    fontFamily: "'Bebas Neue'",
                    fontSize: 18,
                  }}
                >
                  ₹{m.amount.toLocaleString()}
                </td>
                <td style={css.td}>{m.joined}</td>
                <td
                  style={{
                    ...css.td,
                    color:
                      m.attendance > 20
                        ? G.green
                        : m.attendance > 10
                        ? G.gold
                        : G.red,
                  }}
                >
                  {m.attendance} days
                </td>
                <td style={css.td}>
                  <Badge v={m.status} />
                </td>
                <td style={css.td}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      style={css.btnGhost}
                      onClick={() => toggleStatus(m.id)}
                    >
                      {m.status === 'active' ? 'Expire' : 'Activate'}
                    </button>
                    <button
                      style={css.btnRed}
                      onClick={() => deleteMember(m.id)}
                    >
                      ✕
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: G.muted }}>
            No members found
          </div>
        )}
      </div>

      {modal && (
        <Modal title="ADD NEW MEMBER" onClose={() => setModal(false)}>
          <Field label="Full Name">
            <input
              style={css.input}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Member name"
            />
          </Field>
          <Field label="Phone">
            <input
              style={css.input}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone number"
            />
          </Field>
          <Field label="Plan">
            <select
              style={css.select}
              value={form.plan}
              onChange={(e) => setForm({ ...form, plan: e.target.value })}
            >
              {PLANS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </Field>
          <Field label="Monthly Amount (₹)">
            <input
              style={css.input}
              type="number"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="e.g. 3500"
            />
          </Field>
          <Field label="Join Date">
            <input
              style={css.input}
              type="date"
              value={form.joined}
              onChange={(e) => setForm({ ...form, joined: e.target.value })}
            />
          </Field>
          <Field label="Goal">
            <select
              style={css.select}
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
            >
              {GOALS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </Field>
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button style={css.btn} onClick={addMember}>
              Save Member
            </button>
            <button style={css.btnGhost} onClick={() => setModal(false)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ATTENDANCE VIEW
// ═══════════════════════════════════════════════════════════════════════════════
function Attendance({ members, attendance, setAttendance }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayCheckedIn = attendance
    .filter((a) => a.date === todayStr)
    .map((a) => a.memberId);

  const checkIn = (id) => {
    if (todayCheckedIn.includes(id)) return;
    const rec = {
      id: Date.now(),
      memberId: id,
      date: todayStr,
      time: new Date().toLocaleTimeString(),
    };
    setAttendance((prev) => [...prev, rec]);
  };

  const activeMembers = members.filter((m) => m.status === 'active');

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontFamily: "'Bebas Neue'",
            fontSize: 32,
            letterSpacing: 3,
            color: '#fff',
          }}
        >
          ATTENDANCE
        </div>
        <div
          style={{
            fontSize: 12,
            color: G.muted,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          {todayCheckedIn.length} checked in today · {new Date().toDateString()}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))',
          gap: 12,
          marginBottom: 28,
        }}
      >
        {activeMembers.map((m) => {
          const checked = todayCheckedIn.includes(m.id);
          return (
            <div
              key={m.id}
              style={{
                ...css.card,
                borderLeft: `3px solid ${checked ? G.green : G.border}`,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onClick={() => checkIn(m.id)}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <div>
                  <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>
                    {m.name}
                  </div>
                  <div style={{ fontSize: 11, color: G.muted, marginTop: 2 }}>
                    {m.plan}
                  </div>
                </div>
                <div style={{ fontSize: 22, marginTop: -2 }}>
                  {checked ? '✅' : '⬜'}
                </div>
              </div>
              {checked && (
                <div
                  style={{
                    fontSize: 11,
                    color: G.green,
                    marginTop: 8,
                    fontFamily: "'Barlow Condensed'",
                    letterSpacing: 1,
                  }}
                >
                  CHECKED IN ·{' '}
                  {
                    attendance.find(
                      (a) => a.memberId === m.id && a.date === todayStr
                    )?.time
                  }
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={css.card}>
        <div
          style={{
            fontFamily: "'Barlow Condensed'",
            fontSize: 12,
            letterSpacing: 2,
            color: G.gold,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Recent Attendance Log
        </div>
        <table style={css.table}>
          <thead>
            <tr>
              <th style={css.th}>Member</th>
              <th style={css.th}>Date</th>
              <th style={css.th}>Time</th>
            </tr>
          </thead>
          <tbody>
            {attendance
              .slice(-20)
              .reverse()
              .map((a) => {
                const member = members.find((m) => m.id === a.memberId);
                return (
                  <tr key={a.id}>
                    <td style={{ ...css.td, color: '#fff' }}>
                      {member?.name || 'Unknown'}
                    </td>
                    <td style={css.td}>{a.date}</td>
                    <td style={{ ...css.td, color: G.green }}>{a.time}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        {attendance.length === 0 && (
          <div style={{ textAlign: 'center', padding: 30, color: G.muted }}>
            No attendance records yet. Tap a member card above to check in.
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LEADS VIEW
// ═══════════════════════════════════════════════════════════════════════════════
function Leads({ leads, setLeads, members, setMembers }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    source: 'Instagram',
    interest: 'General',
    status: 'warm',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const addLead = () => {
    if (!form.name || !form.phone) return;
    setLeads((prev) => [...prev, { ...form, id: Date.now() }]);
    setModal(false);
    setForm({
      name: '',
      phone: '',
      source: 'Instagram',
      interest: 'General',
      status: 'warm',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
  };

  const convertToMember = (lead) => {
    const newM = {
      id: Date.now(),
      name: lead.name,
      phone: lead.phone,
      plan: lead.interest,
      amount: 1800,
      joined: new Date().toISOString().split('T')[0],
      status: 'active',
      goal: 'Fitness',
      attendance: 0,
    };
    setMembers((prev) => [...prev, newM]);
    setLeads((prev) => prev.filter((l) => l.id !== lead.id));
    alert(`${lead.name} converted to member! 🎉`);
  };

  const updateStatus = (id, status) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const deleteLead = (id) =>
    setLeads((prev) => prev.filter((l) => l.id !== id));

  const statusGroups = ['hot', 'warm', 'cold'];

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Bebas Neue'",
              fontSize: 32,
              letterSpacing: 3,
              color: '#fff',
            }}
          >
            LEAD PIPELINE
          </div>
          <div
            style={{
              fontSize: 12,
              color: G.muted,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            {leads.length} Total ·{' '}
            {leads.filter((l) => l.status === 'hot').length} Hot
          </div>
        </div>
        <button style={css.btn} onClick={() => setModal(true)}>
          + Add Lead
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 16,
        }}
      >
        {statusGroups.map((status) => (
          <div key={status}>
            <div
              style={{
                fontFamily: "'Barlow Condensed'",
                fontSize: 12,
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 12,
                color:
                  status === 'hot'
                    ? G.red
                    : status === 'warm'
                    ? G.gold
                    : G.muted,
              }}
            >
              {status === 'hot' ? '🔥' : status === 'warm' ? '⚡' : '❄️'}{' '}
              {status} ({leads.filter((l) => l.status === status).length})
            </div>
            {leads
              .filter((l) => l.status === status)
              .map((l) => (
                <div
                  key={l.id}
                  style={{
                    ...css.card,
                    marginBottom: 10,
                    borderLeft: `3px solid ${
                      status === 'hot'
                        ? G.red
                        : status === 'warm'
                        ? G.gold
                        : G.muted
                    }`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 14,
                      color: '#fff',
                      fontWeight: 500,
                      marginBottom: 4,
                    }}
                  >
                    {l.name}
                  </div>
                  <div
                    style={{ fontSize: 12, color: G.muted, marginBottom: 8 }}
                  >
                    {l.phone} · {l.source}
                  </div>
                  <Badge v={l.interest} />
                  {l.notes && (
                    <div
                      style={{
                        fontSize: 11,
                        color: G.muted,
                        marginTop: 8,
                        fontStyle: 'italic',
                      }}
                    >
                      {l.notes}
                    </div>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      gap: 6,
                      marginTop: 12,
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      style={{ ...css.btn, fontSize: 11, padding: '6px 10px' }}
                      onClick={() => convertToMember(l)}
                    >
                      ✓ Convert
                    </button>
                    {status !== 'hot' && (
                      <button
                        style={{
                          ...css.btnGhost,
                          fontSize: 11,
                          padding: '5px 8px',
                          color: G.red,
                          borderColor: G.red,
                        }}
                        onClick={() => updateStatus(l.id, 'hot')}
                      >
                        Hot
                      </button>
                    )}
                    {status !== 'cold' && (
                      <button
                        style={{
                          ...css.btnGhost,
                          fontSize: 11,
                          padding: '5px 8px',
                        }}
                        onClick={() => updateStatus(l.id, 'cold')}
                      >
                        Cold
                      </button>
                    )}
                    <button
                      style={{
                        ...css.btnRed,
                        fontSize: 11,
                        padding: '5px 8px',
                      }}
                      onClick={() => deleteLead(l.id)}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>

      {modal && (
        <Modal title="ADD NEW LEAD" onClose={() => setModal(false)}>
          <Field label="Full Name">
            <input
              style={css.input}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Lead's name"
            />
          </Field>
          <Field label="Phone">
            <input
              style={css.input}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone number"
            />
          </Field>
          <Field label="Source">
            <select
              style={css.select}
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
            >
              {SOURCES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Interest">
            <select
              style={css.select}
              value={form.interest}
              onChange={(e) => setForm({ ...form, interest: e.target.value })}
            >
              {PLANS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select
              style={css.select}
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {['hot', 'warm', 'cold'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Notes">
            <textarea
              style={{ ...css.input, minHeight: 70, resize: 'vertical' }}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Any notes about this lead..."
            />
          </Field>
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button style={css.btn} onClick={addLead}>
              Save Lead
            </button>
            <button style={css.btnGhost} onClick={() => setModal(false)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// REVENUE VIEW
// ═══════════════════════════════════════════════════════════════════════════════
function Revenue({ members }) {
  const active = members.filter((m) => m.status === 'active');
  const totalMRR = active.reduce((s, m) => s + m.amount, 0);
  const projected12 = totalMRR * 12;

  const byPlan = PLANS.map((p) => {
    const mems = active.filter((m) => m.plan === p);
    return {
      plan: p,
      count: mems.length,
      revenue: mems.reduce((s, m) => s + m.amount, 0),
    };
  })
    .filter((x) => x.count > 0)
    .sort((a, b) => b.revenue - a.revenue);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontFamily: "'Bebas Neue'",
            fontSize: 32,
            letterSpacing: 3,
            color: '#fff',
          }}
        >
          REVENUE
        </div>
        <div
          style={{
            fontSize: 12,
            color: G.muted,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          Financial Overview
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))',
          gap: 16,
          marginBottom: 28,
        }}
      >
        <Stat
          label="Monthly Revenue"
          value={`₹${totalMRR.toLocaleString()}`}
          sub="Current MRR"
          accent={G.green}
        />
        <Stat
          label="Annual Projection"
          value={`₹${(projected12 / 100000).toFixed(1)}L`}
          sub="If same members"
          accent={G.gold}
        />
        <Stat
          label="Avg Per Member"
          value={`₹${active.length ? Math.round(totalMRR / active.length) : 0}`}
          sub="Per active member"
          accent={G.blue}
        />
        <Stat
          label="Active Members"
          value={active.length}
          sub="Revenue-generating"
          accent={G.gold}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={css.card}>
          <div
            style={{
              fontFamily: "'Barlow Condensed'",
              fontSize: 12,
              letterSpacing: 2,
              color: G.gold,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Revenue by Plan
          </div>
          {byPlan.map((p) => (
            <div key={p.plan} style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <div style={{ fontSize: 13, color: '#ccc' }}>
                  {p.plan}{' '}
                  <span style={{ color: G.muted }}>({p.count} members)</span>
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue'",
                    fontSize: 20,
                    color: G.green,
                  }}
                >
                  ₹{p.revenue.toLocaleString()}
                </div>
              </div>
              <div style={{ background: '#111', height: 6, borderRadius: 1 }}>
                <div
                  style={{
                    width: `${(p.revenue / totalMRR) * 100}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${G.gold}, ${G.green})`,
                  }}
                />
              </div>
              <div style={{ fontSize: 11, color: G.muted, marginTop: 4 }}>
                {((p.revenue / totalMRR) * 100).toFixed(1)}% of total
              </div>
            </div>
          ))}
        </div>

        <div style={css.card}>
          <div
            style={{
              fontFamily: "'Barlow Condensed'",
              fontSize: 12,
              letterSpacing: 2,
              color: G.gold,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Growth Targets
          </div>
          {[
            { label: '100 Members @ ₹2,000 avg', target: 200000 },
            { label: '200 Members @ ₹2,500 avg', target: 500000 },
            { label: '300 Members + PT/Online', target: 900000 },
          ].map((t) => (
            <div key={t.label} style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <div style={{ fontSize: 12, color: '#ccc' }}>{t.label}</div>
                <div style={{ fontSize: 12, color: G.muted }}>
                  ₹{(t.target / 1000).toFixed(0)}K
                </div>
              </div>
              <div style={{ background: '#111', height: 8, borderRadius: 1 }}>
                <div
                  style={{
                    width: `${Math.min(100, (totalMRR / t.target) * 100)}%`,
                    height: '100%',
                    background: totalMRR >= t.target ? G.green : G.gold,
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: totalMRR >= t.target ? G.green : G.muted,
                  marginTop: 4,
                }}
              >
                {totalMRR >= t.target
                  ? '✓ ACHIEVED'
                  : `${((totalMRR / t.target) * 100).toFixed(0)}% there · ₹${(
                      t.target - totalMRR
                    ).toLocaleString()} to go`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
const NAV = [
  { id: 'dashboard', icon: '⚡', label: 'Dashboard' },
  { id: 'members', icon: '👥', label: 'Members' },
  { id: 'attendance', icon: '✅', label: 'Attendance' },
  { id: 'leads', icon: '🎯', label: 'Leads' },
  { id: 'revenue', icon: '💰', label: 'Revenue' },
];

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [members, setMembers] = useState(INIT_MEMBERS);
  const [leads, setLeads] = useState(INIT_LEADS);
  const [attendance, setAttendance] = useState(INIT_ATTENDANCE);
  const [loaded, setLoaded] = useState(false);

  // Load from persistent storage
  useEffect(() => {
    (async () => {
      const m = await store.get('pb_members');
      const l = await store.get('pb_leads');
      const a = await store.get('pb_attendance');
      if (m) setMembers(m);
      if (l) setLeads(l);
      if (a) setAttendance(a);
      setLoaded(true);
    })();
  }, []);

  // Save to persistent storage
  useEffect(() => {
    if (loaded) store.set('pb_members', members);
  }, [members, loaded]);
  useEffect(() => {
    if (loaded) store.set('pb_leads', leads);
  }, [leads, loaded]);
  useEffect(() => {
    if (loaded) store.set('pb_attendance', attendance);
  }, [attendance, loaded]);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700&family=Barlow:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      <div style={css.app}>
        {/* SIDEBAR */}
        <div style={css.sidebar}>
          <div
            style={{
              padding: '24px 20px 20px',
              borderBottom: `1px solid ${G.border}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue'",
                fontSize: 22,
                letterSpacing: 3,
                color: G.gold,
                lineHeight: 1,
              }}
            >
              PB
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue'",
                fontSize: 13,
                letterSpacing: 2,
                color: '#fff',
              }}
            >
              POWERBUILDING
            </div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 1,
                color: G.muted,
                marginTop: 4,
                textTransform: 'uppercase',
              }}
            >
              Business Dashboard
            </div>
          </div>
          <nav style={{ flex: 1, padding: '16px 0' }}>
            {NAV.map((n) => (
              <div
                key={n.id}
                onClick={() => setPage(n.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '11px 20px',
                  cursor: 'pointer',
                  background:
                    page === n.id ? 'rgba(212,160,23,0.08)' : 'transparent',
                  borderLeft: `3px solid ${
                    page === n.id ? G.gold : 'transparent'
                  }`,
                  transition: 'all 0.15s',
                }}
              >
                <span style={{ fontSize: 16 }}>{n.icon}</span>
                <span
                  style={{
                    fontFamily: "'Barlow Condensed'",
                    fontSize: 14,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    color: page === n.id ? G.gold : G.muted,
                  }}
                >
                  {n.label}
                </span>
              </div>
            ))}
          </nav>
          <div
            style={{ padding: '16px 20px', borderTop: `1px solid ${G.border}` }}
          >
            <div style={{ fontSize: 11, color: G.muted, letterSpacing: 1 }}>
              Data auto-saved
            </div>
            <div style={{ fontSize: 10, color: '#444', marginTop: 2 }}>
              {members.length} members · {leads.length} leads
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div style={css.main}>
          <div style={css.topbar}>
            <div
              style={{
                fontFamily: "'Barlow Condensed'",
                fontSize: 13,
                letterSpacing: 2,
                color: G.muted,
                textTransform: 'uppercase',
              }}
            >
              {NAV.find((n) => n.id === page)?.icon}{' '}
              {NAV.find((n) => n.id === page)?.label}
            </div>
            <div style={{ fontSize: 12, color: G.muted }}>
              {new Date().toDateString()}
            </div>
          </div>
          <div style={css.content}>
            {page === 'dashboard' && (
              <Dashboard
                members={members}
                leads={leads}
                attendance={attendance}
              />
            )}
            {page === 'members' && (
              <Members members={members} setMembers={setMembers} />
            )}
            {page === 'attendance' && (
              <Attendance
                members={members}
                attendance={attendance}
                setAttendance={setAttendance}
              />
            )}
            {page === 'leads' && (
              <Leads
                leads={leads}
                setLeads={setLeads}
                members={members}
                setMembers={setMembers}
              />
            )}
            {page === 'revenue' && <Revenue members={members} />}
          </div>
        </div>
      </div>
    </>
  );
}
