import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { createReport } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import EmployeesTab   from '../components/tabs/EmployeesTab'
import ProductionTab  from '../components/tabs/ProductionTab'
import FinanceTab     from '../components/tabs/FinanceTab'
import OperationsTab  from '../components/tabs/OperationsTab'
import ChallengesTab  from '../components/tabs/ChallengesTab'

const TABS = ['Employees', 'Production', 'Finance', 'Operations', 'Challenges']

const EMPTY = {
  quarter: 'Q1-2026',
  period_start: '2026-01-01',
  period_end: '2026-03-31',
  employees: [
    { month:'jan', male:0, female:0, permanent:0, casual:0, youth:0, pwd:0 },
    { month:'feb', male:0, female:0, permanent:0, casual:0, youth:0, pwd:0 },
    { month:'mar', male:0, female:0, permanent:0, casual:0, youth:0, pwd:0 },
  ],
  production: [
    { month:'jan', feed_type:'pigs',    volume_tonnes:0 },
    { month:'feb', feed_type:'pigs',    volume_tonnes:0 },
    { month:'mar', feed_type:'pigs',    volume_tonnes:0 },
    { month:'jan', feed_type:'poultry', volume_tonnes:0 },
    { month:'feb', feed_type:'poultry', volume_tonnes:0 },
    { month:'mar', feed_type:'poultry', volume_tonnes:0 },
  ],
  financials: [
    ...['jan','feb','mar'].flatMap(m => [
      { month:m, feed_type:'pigs',    category:'sales',      amount_rwf:0 },
      { month:m, feed_type:'poultry', category:'sales',      amount_rwf:0 },
      { month:m, feed_type:'pigs',    category:'exports',    amount_rwf:0 },
      { month:m, feed_type:'poultry', category:'exports',    amount_rwf:0 },
      { month:m, feed_type:null,      category:'profit',     amount_rwf:0 },
      { month:m, feed_type:null,      category:'investment', amount_rwf:0 },
    ])
  ],
  machine_utilization: [
    { month:'jan', capacity_tonnes:0, utilization_pct:0 },
    { month:'feb', capacity_tonnes:0, utilization_pct:0 },
    { month:'mar', capacity_tonnes:0, utilization_pct:0 },
  ],
  challenges: [{ challenge:'', special_request:'' }],
}

export default function UserSubmit() {
  const { logout, user } = useAuth()
  const [tab, setTab]   = useState(0)
  const [data, setData] = useState(EMPTY)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const mutation = useMutation({
    mutationFn: createReport,
    onSuccess: () => {
      setSubmitted(true)
      setError(null)
    },
    onError: (err) => {
      setError(err.response?.data?.error || 'Failed to submit report. Please try again.')
    }
  })

  function update(section, index, field, value) {
    setData(prev => {
      const copy = [...prev[section]]
      copy[index] = { ...copy[index], [field]: value }
      return { ...prev, [section]: copy }
    })
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gorilla-bg flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-gorilla-poultry/20 border border-gorilla-poultry/40 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-gorilla-poultry" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-display text-2xl font-bold text-gorilla-text mb-2">Report Submitted!</h2>
          <p className="text-gorilla-muted text-sm mb-8">
            Your quarterly report has been successfully submitted and is pending admin review.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              className="btn-primary"
              onClick={() => { setSubmitted(false); setData(EMPTY); setTab(0) }}
            >
              Submit Another
            </button>
            <button className="btn-ghost" onClick={logout}>Sign Out</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gorilla-bg">
      <header className="border-b border-gorilla-border bg-gorilla-surface/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-gorilla-accent flex items-center justify-center text-gorilla-bg font-display font-bold text-xs">G</span>
            <span className="font-display font-semibold text-gorilla-text tracking-tight">Gorilla Reports</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gorilla-muted">{user?.name}</span>
            <button onClick={logout} className="btn-ghost text-xs py-1.5 px-3">Sign out</button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-bold text-gorilla-text mb-1">Submit Quarterly Report</h1>
          <p className="text-gorilla-muted text-sm">Fill in all sections and submit when ready</p>
        </div>

        {/* Quarter header */}
        <div className="card mb-6">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">Quarter</label>
              <input className="input-field" value={data.quarter}
                onChange={e => setData(p => ({ ...p, quarter: e.target.value }))} />
            </div>
            <div>
              <label className="label">Period Start</label>
              <input className="input-field" type="date" value={data.period_start}
                onChange={e => setData(p => ({ ...p, period_start: e.target.value }))} />
            </div>
            <div>
              <label className="label">Period End</label>
              <input className="input-field" type="date" value={data.period_end}
                onChange={e => setData(p => ({ ...p, period_end: e.target.value }))} />
            </div>
          </div>
        </div>

        {/* Error banner */}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-gorilla-danger/10 border border-gorilla-danger/30 text-gorilla-danger text-sm">
            ⚠ {error}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-6 border-b border-gorilla-border mb-6">
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)}
              className={`pb-3 text-sm ${tab === i ? 'tab-active' : 'tab-inactive'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="card">
          {tab === 0 && <EmployeesTab    data={data.employees}           onChange={(i,f,v) => update('employees', i, f, v)} />}
          {tab === 1 && <ProductionTab   data={data.production}          onChange={(i,f,v) => update('production', i, f, v)} />}
          {tab === 2 && <FinanceTab      data={data.financials}          onChange={(i,f,v) => update('financials', i, f, v)} />}
          {tab === 3 && <OperationsTab   data={data.machine_utilization} onChange={(i,f,v) => update('machine_utilization', i, f, v)} />}
          {tab === 4 && <ChallengesTab   data={data.challenges}
            onChange={(i,f,v) => update('challenges', i, f, v)}
            onAdd={() => setData(p => ({ ...p, challenges: [...p.challenges, { challenge:'', special_request:'' }] }))}
            onRemove={i => setData(p => ({ ...p, challenges: p.challenges.filter((_,j) => j !== i) }))}
          />}
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            disabled={mutation.isPending}
            onClick={() => mutation.mutate(data)}
            className="btn-primary"
          >
            {mutation.isPending ? 'Submitting…' : 'Submit Report'}
          </button>
        </div>
      </main>
    </div>
  )
}
