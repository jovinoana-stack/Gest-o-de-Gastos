import { useState } from 'react';

export function TaxRatesPage() {
  const [rates, setRates] = useState([{ id: crypto.randomUUID(), name: 'TR + Juros Obra', value: 11.2 }]);
  const [name, setName] = useState('');
  const [value, setValue] = useState(0);

  return (
    <section>
      <h2>Taxas Caixa</h2>
      <article className="card">
        <div className="actions">
          <input placeholder="Nome da taxa" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="number" step="0.01" placeholder="%" value={value} onChange={(e) => setValue(Number(e.target.value))} />
          <button type="button" onClick={() => { if (!name) return; setRates([{ id: crypto.randomUUID(), name, value }, ...rates]); setName(''); setValue(0); }}>
            Adicionar
          </button>
        </div>
        {rates.map((rate) => <p key={rate.id}>{rate.name}: <strong>{rate.value}%</strong></p>)}
      </article>
    </section>
  );
}
