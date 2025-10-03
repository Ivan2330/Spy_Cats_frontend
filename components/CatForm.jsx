'use client';

import { useState } from 'react';
import { CatsAPI } from '@/lib/api';

const initial = {
  name: '',
  years_experience: '',
  breed: '',
  salary: '',
};

export default function CatForm({ onCreated }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ok, setOk] = useState(null);

  function setField(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOk(null);

    const payload = {
      name: form.name.trim(),
      years_experience: Number(form.years_experience),
      breed: form.breed.trim(),
      salary: Number(form.salary),
    };

    try {
      await CatsAPI.create(payload);
      setOk('Cat has been created.');
      setForm(initial);
      onCreated?.();
    } catch (err) {
      // Показуємо будь-яке адекватне повідомлення з бекенду (422 detail / message / інше)
      setError(err?.message || 'Failed to create cat.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>Add a Spy Cat</h2>
      <p className="small">All fields are required. Breed will be validated via TheCatAPI on the backend.</p>
      <div className="hr" />
      {error && <div className="alert alert-error">{error}</div>}
      {ok && <div className="alert alert-ok">{ok}</div>}

      <form onSubmit={handleSubmit} className="stack" style={{ marginTop: 10 }}>
        <div className="stack">
          <label>Name</label>
          <input
            className="input"
            value={form.name}
            onChange={e => setField('name', e.target.value)}
            placeholder="Mr. Whiskers"
            required
          />
        </div>

        <div className="stack">
          <label>Years of Experience</label>
          <input
            className="input"
            type="number"
            min="0"
            value={form.years_experience}
            onChange={e => setField('years_experience', e.target.value)}
            placeholder="3"
            required
          />
        </div>

        <div className="stack">
          <label>Breed</label>
          <input
            className="input"
            value={form.breed}
            onChange={e => setField('breed', e.target.value)}
            placeholder="British Shorthair"
            required
          />
        </div>

        <div className="stack">
          <label>Salary (USD)</label>
          <input
            className="input"
            type="number"
            min="0"
            step="0.01"
            value={form.salary}
            onChange={e => setField('salary', e.target.value)}
            placeholder="1200"
            required
          />
        </div>

        <div className="row" style={{ justifyContent: 'space-between', marginTop: 6 }}>
          <button className="btn" disabled={loading} type="submit">
            {loading ? 'Saving…' : 'Create'}
          </button>
          <button
            className="btn-soft"
            type="button"
            onClick={() => { setForm(initial); setError(null); setOk(null); }}
            disabled={loading}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
