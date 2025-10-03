'use client';

import { useEffect, useState } from 'react';
import { CatsAPI } from '@/lib/api';

function SalaryEditor({ id, value, onSaved }) {
  const [editing, setEditing] = useState(false);
  const [salary, setSalary] = useState(String(value ?? ''));
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState(null);

  async function save() {
    setSaving(true);
    setErr(null);
    try {
      const asNumber = Number(salary);
      if (Number.isNaN(asNumber) || asNumber < 0) {
        setErr('Enter a valid non-negative number.');
        setSaving(false);
        return;
      }
      await CatsAPI.updateSalary(id, asNumber);
      setEditing(false);
      onSaved?.();
    } catch (e) {
      setErr(e.message || 'Failed to update salary.');
    } finally {
      setSaving(false);
    }
  }

  if (!editing) {
    return (
      <div className="row" style={{ alignItems: 'center' }}>
        <span>${value?.toLocaleString?.() ?? value}</span>
        <button className="btn-soft" style={{ marginLeft: 8 }} onClick={() => setEditing(true)}>Edit</button>
      </div>
    );
  }
  return (
    <div className="stack">
      <div className="row">
        <input className="input" style={{ maxWidth: 140 }}
               value={salary}
               onChange={e => setSalary(e.target.value)}
               placeholder="0.00" />
        <button className="btn" onClick={save} disabled={saving} style={{ marginLeft: 8 }}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button className="btn-soft" onClick={() => { setEditing(false); setErr(null); setSalary(String(value ?? '')); }} disabled={saving} style={{ marginLeft: 8 }}>
          Cancel
        </button>
      </div>
      {err && <div className="alert alert-error">{err}</div>}
    </div>
  );
}

export default function CatTable() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [opErr, setOpErr] = useState(null);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const data = await CatsAPI.list();
      setCats(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e.message || 'Failed to load cats.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    setOpErr(null);
    try {
      await CatsAPI.remove(id);
      await load();
    } catch (e) {
      setOpErr(e.message || 'Delete failed.');
    }
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h2>All Spy Cats</h2>
        <span className="badge">{cats.length} total</span>
      </div>
      <div className="hr" />
      {err && <div className="alert alert-error">{err}</div>}
      {opErr && <div className="alert alert-error">{opErr}</div>}
      {loading ? (
        <div className="small">Loading…</div>
      ) : cats.length === 0 ? (
        <div className="small">No cats yet. Add the first one on the left.</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>#ID</th>
                <th>Name</th>
                <th>Breed</th>
                <th>Experience</th>
                <th>Salary</th>
                <th style={{ width: 120 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cats.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.breed}</td>
                  <td>{c.years_experience} yrs</td>
                  <td>
                    <SalaryEditor id={c.id} value={c.salary} onSaved={load} />
                  </td>
                  <td>
                    <button className="btn-danger" onClick={() => remove(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
