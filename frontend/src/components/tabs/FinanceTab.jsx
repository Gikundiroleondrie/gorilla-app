import MonthRow from '../ui/MonthRow'

const MONTHS = ['jan','feb','mar']

export default function FinanceTab({ data, update }) {
  const get = (type, cat) => MONTHS.map(m => {
    const row = data.find(r => r.month === m && r.feed_type === (type||null) && r.category === cat)
    return row?.amount_rwf ?? 0
  })

  const set = (type, cat, vals) => {
    const next = data.map(r => {
      const idx = MONTHS.indexOf(r.month)
      if (r.category === cat && r.feed_type === (type||null)) return { ...r, amount_rwf: vals[idx] }
      return r
    })
    update(next)
  }

  return (
    <div className="space-y-4">
      <h2 className="font-display font-semibold text-gorilla-sub text-xs uppercase tracking-widest mb-4">Financials (Rwf)</h2>

      <div className="card">
        <Tag color="pig">Pigs</Tag>
        <MonthRow label="Sales"   values={get('pigs','sales')}   onChange={v => set('pigs','sales',v)} />
        <MonthRow label="Exports" values={get('pigs','exports')} onChange={v => set('pigs','exports',v)} />
      </div>

      <div className="card">
        <Tag color="poultry">Poultry</Tag>
        <MonthRow label="Sales"   values={get('poultry','sales')}   onChange={v => set('poultry','sales',v)} />
        <MonthRow label="Exports" values={get('poultry','exports')} onChange={v => set('poultry','exports',v)} />
      </div>

      <div className="card">
        <p className="font-display font-semibold text-sm text-gorilla-text mb-4">Other</p>
        <MonthRow label="Profit"         values={get(null,'profit')}     onChange={v => set(null,'profit',v)} />
        <MonthRow label="New Investment" values={get(null,'investment')} onChange={v => set(null,'investment',v)} />
      </div>
    </div>
  )
}

function Tag({ color, children }) {
  const cls = color === 'pig'
    ? 'bg-gorilla-pig/20 text-gorilla-pig'
    : 'bg-gorilla-poultry/20 text-gorilla-poultry'
  return (
    <span className={`inline-block text-xs font-display font-semibold px-2 py-0.5 rounded mb-4 ${cls}`}>
      {children}
    </span>
  )
}
