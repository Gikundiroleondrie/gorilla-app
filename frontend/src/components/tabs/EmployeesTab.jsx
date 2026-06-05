import MonthRow from '../ui/MonthRow'

const FIELDS = ['male','female','permanent','casual','youth','pwd']
const LABELS = { male:'Male', female:'Female', permanent:'Permanent', casual:'Casual', youth:'Youth (18-35)', pwd:'PWD' }

export default function EmployeesTab({ data, update }) {
  const get = (field) => data.map(r => r[field] ?? 0)
  const set = (field, vals) => {
    const next = data.map((r, i) => ({ ...r, [field]: vals[i] }))
    update(next)
  }

  return (
    <div>
      <h2 className="font-display font-semibold text-gorilla-sub text-xs uppercase tracking-widest mb-4">Number of Employees</h2>
      <div className="card">
        {FIELDS.map(f => (
          <MonthRow key={f} label={LABELS[f]} values={get(f)} onChange={v => set(f, v)} min={0} />
        ))}
      </div>
    </div>
  )
}
