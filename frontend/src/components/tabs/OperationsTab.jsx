import MonthRow from '../ui/MonthRow'

export default function OperationsTab({ data, update }) {
  const get = (field) => data.map(r => r[field] ?? 0)
  const set = (field, vals) => {
    const next = data.map((r, i) => ({ ...r, [field]: vals[i] }))
    update(next)
  }

  const caps = get('capacity_tonnes')
  const utils = get('utilization_pct')
  const avgCap  = (caps.reduce((a,b)=>a+b,0)/3).toFixed(1)
  const avgUtil = (utils.reduce((a,b)=>a+b,0)/3).toFixed(1)

  return (
    <div>
      <h2 className="font-display font-semibold text-gorilla-sub text-xs uppercase tracking-widest mb-4">Machine Utilization</h2>
      <div className="card mb-4">
        <MonthRow label="Capacity (T)"    values={caps}  onChange={v => set('capacity_tonnes', v)} step="0.1" />
        <MonthRow label="Utilization (%)" values={utils} onChange={v => set('utilization_pct', v)} step="0.1" min={0} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="card">
          <p className="label">Avg capacity (Q1)</p>
          <p className="font-mono text-xl text-gorilla-accent">{avgCap} T</p>
        </div>
        <div className="card">
          <p className="label">Avg utilization (Q1)</p>
          <p className="font-mono text-xl text-gorilla-accent">{avgUtil}%</p>
        </div>
      </div>
    </div>
  )
}
