import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useNavigate } from 'react-router-dom'
import { getReport, deleteReport, updateStatus } from '../lib/api'

const MONTHS = ['jan','feb','mar']
const fmt = n => n != null ? Number(n).toLocaleString() : '–'

const STATUS_STYLES = {
  pending:  'bg-gorilla-pig/10 text-gorilla-pig border-gorilla-pig/30',
  approved: 'bg-gorilla-poultry/10 text-gorilla-poultry border-gorilla-poultry/30',
  outgoing: 'bg-gorilla-accent/10 text-gorilla-accent border-gorilla-accent/30',
}

export default function ReportDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const { data, isLoading } = useQuery({ queryKey: ['report', id], queryFn: () => getReport(id) })

  const del = useMutation({
    mutationFn: deleteReport,
    onSuccess: () => navigate('/')
  })
  const setStatus = useMutation({
    mutationFn: ({ id, status }) => updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries(['report', id])
  })

  if (isLoading) return <p className="text-gorilla-muted text-sm mt-8">Loading…</p>
  if (!data) return <p className="text-gorilla-danger text-sm mt-8">Report not found.</p>

  const emp  = (month) => data.employees?.find(e => e.month === month) || {}
  const prod = (month, type) => data.production?.find(p => p.month === month && p.feed_type === type)?.volumeTonnes
  const fin  = (month, type, cat) => data.financials?.find(f => f.month === month && f.feedType === (type||null) && f.category === cat)?.amountRwf
  const util = (month) => data.machineUtilization?.find(m => m.month === month) || {}

  return (
    <div className="min-h-screen bg-gorilla-bg">
      <header className="border-b border-gorilla-border bg-gorilla-surface/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="text-gorilla-muted text-sm hover:text-gorilla-text transition-colors">← Back to Reports</button>
          <div className="flex items-center gap-2">
            {data.status !== 'approved' && (
              <button className="text-xs px-3 py-1.5 rounded border border-gorilla-poultry/40 text-gorilla-poultry hover:bg-gorilla-poultry/10 transition-colors"
                onClick={() => setStatus.mutate({ id, status: 'approved' })}>Approve</button>
            )}
            {data.status !== 'outgoing' && (
              <button className="text-xs px-3 py-1.5 rounded border border-gorilla-accent/40 text-gorilla-accent hover:bg-gorilla-accent/10 transition-colors"
                onClick={() => setStatus.mutate({ id, status: 'outgoing' })}>Outgoing</button>
            )}
            {data.status !== 'pending' && (
              <button className="text-xs px-3 py-1.5 rounded border border-gorilla-border text-gorilla-muted hover:border-gorilla-muted transition-colors"
                onClick={() => setStatus.mutate({ id, status: 'pending' })}>Reset to Pending</button>
            )}
            <button
              className="text-gorilla-danger text-xs px-3 py-1.5 rounded border border-gorilla-border hover:border-gorilla-danger transition-colors"
              onClick={() => { if (confirm('Delete this report?')) del.mutate(id) }}>
              Delete
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-baseline gap-4 mb-2">
          <h1 className="font-display text-3xl font-bold text-gorilla-text">{data.quarter}</h1>
          <span className={`text-xs px-2 py-0.5 rounded border font-mono ${STATUS_STYLES[data.status] || STATUS_STYLES.pending}`}>
            {data.status}
          </span>
        </div>
        <div className="flex gap-4 mb-8 text-xs text-gorilla-muted font-mono">
          <span>{data.periodStart && new Date(data.periodStart).toLocaleDateString()} – {data.periodEnd && new Date(data.periodEnd).toLocaleDateString()}</span>
          {data.submittedByName && <span>· Submitted by {data.submittedByName}</span>}
        </div>

        <Section title="Employees">
          <Table headers={['Category','Jan','Feb','Mar']} rows={[
            ['Male',      fmt(emp('jan').male),      fmt(emp('feb').male),      fmt(emp('mar').male)],
            ['Female',    fmt(emp('jan').female),    fmt(emp('feb').female),    fmt(emp('mar').female)],
            ['Permanent', fmt(emp('jan').permanent), fmt(emp('feb').permanent), fmt(emp('mar').permanent)],
            ['Casual',    fmt(emp('jan').casual),    fmt(emp('feb').casual),    fmt(emp('mar').casual)],
            ['Youth',     fmt(emp('jan').youth),     fmt(emp('feb').youth),     fmt(emp('mar').youth)],
            ['PWD',       fmt(emp('jan').pwd),       fmt(emp('feb').pwd),       fmt(emp('mar').pwd)],
          ]} />
        </Section>

        <Section title="Production (tonnes)">
          <Table headers={['Feed type','Jan','Feb','Mar']} rows={[
            ['Pigs',    fmt(prod('jan','pigs')),    fmt(prod('feb','pigs')),    fmt(prod('mar','pigs'))],
            ['Poultry', fmt(prod('jan','poultry')), fmt(prod('feb','poultry')), fmt(prod('mar','poultry'))],
          ]} />
        </Section>

        <Section title="Financials (Rwf)">
          <Table headers={['Item','Jan','Feb','Mar']} rows={[
            ['Sales – Pigs',      fmt(fin('jan','pigs','sales')),      fmt(fin('feb','pigs','sales')),      fmt(fin('mar','pigs','sales'))],
            ['Sales – Poultry',   fmt(fin('jan','poultry','sales')),   fmt(fin('feb','poultry','sales')),   fmt(fin('mar','poultry','sales'))],
            ['Exports – Pigs',    fmt(fin('jan','pigs','exports')),    fmt(fin('feb','pigs','exports')),    fmt(fin('mar','pigs','exports'))],
            ['Exports – Poultry', fmt(fin('jan','poultry','exports')), fmt(fin('feb','poultry','exports')), fmt(fin('mar','poultry','exports'))],
            ['Profit',            fmt(fin('jan',null,'profit')),       fmt(fin('feb',null,'profit')),       fmt(fin('mar',null,'profit'))],
            ['New Investment',    fmt(fin('jan',null,'investment')),   fmt(fin('feb',null,'investment')),   fmt(fin('mar',null,'investment'))],
          ]} />
        </Section>

        <Section title="Machine Utilization">
          <Table headers={['Metric','Jan','Feb','Mar']} rows={[
            ['Capacity (T)',     fmt(util('jan').capacityTonnes), fmt(util('feb').capacityTonnes), fmt(util('mar').capacityTonnes)],
            ['Utilization (%)',  fmt(util('jan').utilizationPct), fmt(util('feb').utilizationPct), fmt(util('mar').utilizationPct)],
          ]} />
        </Section>

        {data.challenges?.length > 0 && (
          <Section title="Challenges">
            <div className="grid gap-3">
              {data.challenges.map((c,i) => (
                <div key={i} className="grid grid-cols-2 gap-4 card">
                  <div>
                    <p className="label">Challenge</p>
                    <p className="text-sm text-gorilla-text">{c.challenge || '–'}</p>
                  </div>
                  <div>
                    <p className="label">Special Request</p>
                    <p className="text-sm text-gorilla-text">{c.specialRequest || '–'}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}
      </main>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="font-display font-semibold text-gorilla-sub text-xs uppercase tracking-widest mb-3">{title}</h2>
      {children}
    </div>
  )
}

function Table({ headers, rows }) {
  return (
    <div className="card p-0 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gorilla-border">
            {headers.map(h => (
              <th key={h} className="text-left text-xs text-gorilla-muted uppercase tracking-wider px-4 py-3 font-body font-normal">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-gorilla-border/50 last:border-0 hover:bg-gorilla-surface/30">
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 ${j===0 ? 'text-gorilla-sub' : 'text-gorilla-text font-mono text-xs'}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
