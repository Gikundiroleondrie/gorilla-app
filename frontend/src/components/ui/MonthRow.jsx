// Shared helper: a labelled row of 3 month inputs
export default function MonthRow({ label, values, onChange, type='number', step, min=0 }) {
  const months = ['Jan', 'Feb', 'Mar']
  return (
    <div className="grid grid-cols-4 gap-3 items-center mb-3">
      <span className="text-sm text-gorilla-sub">{label}</span>
      {months.map((m, i) => (
        <div key={m}>
          <label className="label">{m}</label>
          <input
            type={type}
            step={step}
            min={min}
            className="input-field"
            value={values[i] ?? ''}
            onChange={e => {
              const copy = [...values]
              copy[i] = type === 'number' ? parseFloat(e.target.value)||0 : e.target.value
              onChange(copy)
            }}
          />
        </div>
      ))}
    </div>
  )
}
