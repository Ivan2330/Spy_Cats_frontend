'use client';

import CatForm from '@/components/CatForm';
import CatTable from '@/components/CatTable';
import { useState } from 'react';

export default function Page() {
  // ключ, щоб перезавантажити список після створення кота
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <main className="grid">
      <div>
        <div className="card" style={{ marginBottom: 16 }}>
          <h1>Spy Cats Management</h1>
          <p className="small">
            Create, list, update salary and delete spy cats. API base:{' '}
            <code>{process.env.NEXT_PUBLIC_API_BASE}</code>
          </p>
        </div>

        <CatForm onCreated={() => setReloadKey((k) => k + 1)} />
      </div>

      <div key={reloadKey}>
        <CatTable />
      </div>
    </main>
  );
}
