export default function ChallengesTab({ data, update }) {
  const setRow = (i, field, val) => {
    const next = data.map((r, idx) => idx === i ? { ...r, [field]: val } : r)
    update(next)
  }
  const addRow = () => update([...data, { challenge:'', special_request:'' }])
  const removeRow = (i) => update(data.filter((_, idx) => idx !== i))

  return (
    <div>
      <h2 className="font-display font-semibold text-gorilla-sub text-xs uppercase tracking-widest mb-4">Challenges &amp; Special Requests</h2>
      <div className="space-y-3">
        {data.map((row, i) => (
          <div key={i} className="card grid grid-cols-2 gap-4 relative">
            <div>
              <label className="label">Challenge {i+1}</label>
              <textarea className="input-field resize-none h-24" placeholder="Describe the challenge…"
                value={row.challenge} onChange={e => setRow(i,'challenge',e.target.value)} />
            </div>
            <div>
              <label className="label">Special Request {i+1}</label>
              <textarea className="input-field resize-none h-24" placeholder="Related request or recommendation…"
                value={row.special_request} onChange={e => setRow(i,'special_request',e.target.value)} />
            </div>
            {data.length > 1 && (
              <button onClick={() => removeRow(i)}
                className="absolute top-3 right-3 text-gorilla-muted hover:text-gorilla-danger text-xs transition-colors">✕</button>
            )}
          </div>
        ))}
      </div>
      <button onClick={addRow} className="mt-3 btn-ghost w-full text-center">+ Add challenge</button>
    </div>
  )
}
