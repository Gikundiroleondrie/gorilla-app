import MonthRow from '../ui/MonthRow'

export default function ProductionTab({ data, update }) {
  const get = (type) => data.filter(r => r.feed_type === type).map(r => r.volume_tonnes)
  const set = (type, vals) => {
    const next = data.map(r => r.feed_type === type
      ? { ...r, volume_tonnes: vals[['jan','feb','mar'].indexOf(r.month)] }
      : r)
    update(next)
  }

  return (
    <div>
      <h2 className="font-display font-semibold text-gorilla-sub text-xs uppercase tracking-widest mb-4">Production (Tonnes)</h2>
      <div className="card mb-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-gorilla-pig inline-block"></span>
          <span className="font-display font-semibold text-sm text-gorilla-text">Pig feed</span>
        </div>
        <MonthRow label="Volume (T)" values={get('pigs')} onChange={v => set('pigs', v)} step="0.1" />
      </div>
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-gorilla-poultry inline-block"></span>
          <span className="font-display font-semibold text-sm text-gorilla-text">Poultry feed</span>
        </div>
        <MonthRow label="Volume (T)" values={get('poultry')} onChange={v => set('poultry', v)} step="0.1" />
      </div>
    </div>
  )
}
