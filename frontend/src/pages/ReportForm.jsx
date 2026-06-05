import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createReport } from '../lib/api'
import EmployeesTab from '../components/tabs/EmployeesTab'
import ProductionTab from '../components/tabs/ProductionTab'
import FinanceTab from '../components/tabs/FinanceTab'
import OperationsTab from '../components/tabs/OperationsTab'
import ChallengesTab from '../components/tabs/ChallengesTab'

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

export default function ReportForm() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [tab, setTab] = useState(0)
  const [data, setData] = useState(EMPTY)
  const [error, setError] = useState(null)

  const mutation = useMutation({
    mutationFn: createReport,
    onSuccess: (res) => {
      qc.invalidateQueries(['reports'])
      navigate(`/report/${res.id}`)
    },
    onError: (err) => setError(err.response?.data?.error || 'Failed to save report.')
  })

  const update = (section, updater) => {
    setData(prev => ({ ...prev, [section]: updater(prev[section]) }))
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-gorilla-text mb-1">New Report</h1>
        <div className="flex gap-3 mt-4">
          <div>
            <label className="label">Quarter</label>
            <input className="input-field w-32" value={data.quarter}
              onChange={e => setData(p => ({...p, quarter: e.target.value}))} />
          </div>
          <div>
            <label className="label">Period start</label>
            <input type="date" className="input-field" value={data.period_start}
              onChange={e => setData(p => ({...p, period_start: e.target.value}))} />
          </div>
          <div>
            <label className="label">Period end</label>
            <input type="date" className="input-field" value={data.period_end}
              onChange={e => setData(p => ({...p, period_end: e.target.value}))} />
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-6 border-b border-gorilla-border mb-8">
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            className={`pb-3 text-sm ${tab===i ? 'tab-active' : 'tab-inactive'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 0 && <EmployeesTab data={data.employees} update={rows => update('employees', () => rows)} />}
      {tab === 1 && <ProductionTab data={data.production} update={rows => update('production', () => rows)} />}
      {tab === 2 && <FinanceTab data={data.financials} update={rows => update('financials', () => rows)} />}
      {tab === 3 && <OperationsTab data={data.machine_utilization} update={rows => update('machine_utilization', () => rows)} />}
      {tab === 4 && <ChallengesTab data={data.challenges} update={rows => update('challenges', () => rows)} />}

      <div className="mt-8 flex items-center gap-4">
        {tab < 4 && <button onClick={() => setTab(t => t+1)} className="btn-ghost">Next →</button>}
        <button onClick={() => mutation.mutate(data)} disabled={mutation.isPending} className="btn-primary">
          {mutation.isPending ? 'Saving…' : 'Submit Report'}
        </button>
        {error && <p className="text-gorilla-danger text-sm">{error}</p>}
      </div>
    </div>
  )
}
