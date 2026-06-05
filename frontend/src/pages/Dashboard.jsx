import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getReports, deleteReport, updateStatus } from '../lib/api'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const STATUS_STYLES = {
  pending:  'bg-gorilla-pig/10 text-gorilla-pig border-gorilla-pig/30',
  approved: 'bg-gorilla-poultry/10 text-gorilla-poultry border-gorilla-poultry/30',
  outgoing: 'bg-gorilla-accent/10 text-gorilla-accent border-gorilla-accent/30',
}

export default function Dashboard() {
  const qc = useQueryClient()
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const { data: reports = [], isLoading } = useQuery({ queryKey: ['reports'], queryFn: getReports })

  const del = useMutation({
    mutationFn: deleteReport,
    onSuccess: () => qc.invalidateQueries(['reports'])
  })
  const setStatus = useMutation({
    mutationFn: ({ id, status }) => updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries(['reports'])
  })

  return (
    <div className="min-h-screen bg-gorilla-bg">
      <header className="border-b border-gorilla-border bg-gorilla-surface/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-gorilla-accent flex items-center justify-center text-gorilla-bg font-display font-bold text-xs">G</span>
            <span className="font-display font-semibold text-gorilla-text tracking-tight">Gorilla Reports</span>
            <span className="text-xs text-gorilla-muted border border-gorilla-border rounded px-2 py-0.5 ml-1">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gorilla-muted">{user?.name}</span>
            <button onClick={logout} className="btn-ghost text-xs py-1.5 px-3">Sign out</button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-gorilla-text mb-1">Reports</h1>
          <p className="text-gorilla-muted text-sm">All quarterly submissions — review, approve or delete</p>
        </div>

        {isLoading && <p className="text-gorilla-muted text-sm">Loading…</p>}

        {!isLoading && reports.length === 0 && (
          <div className="card text-center py-16">
            <p className="text-gorilla-muted">No reports submitted yet.</p>
          </div>
        )}

        <div className="grid gap-3">
          {reports.map(r => (
            <div
              key={r.id}
              className="card hover:border-gorilla-muted/50 transition-colors cursor-pointer"
              onClick={() => navigate(`/report/${r.id}`)}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-display font-semibold text-gorilla-text">{r.quarter}</span>
                    <span className={`text-xs px-2 py-0.5 rounded border font-mono ${STATUS_STYLES[r.status] || STATUS_STYLES.pending}`}>
                      {r.status}
                    </span>
                  </div>
                  <div className="text-xs text-gorilla-muted font-mono">
                    {r.periodStart ? new Date(r.periodStart).toLocaleDateString() : ''} – {r.periodEnd ? new Date(r.periodEnd).toLocaleDateString() : ''}
                  </div>
                  {r.submittedByName && (
                    <div className="text-xs text-gorilla-sub mt-1">Submitted by {r.submittedByName}</div>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-shrink-0" onClick={e => e.stopPropagation()}>
                  {/* Status buttons */}
                  {r.status !== 'approved' && (
                    <button
                      className="text-xs px-3 py-1.5 rounded border border-gorilla-poultry/40 text-gorilla-poultry hover:bg-gorilla-poultry/10 transition-colors"
                      onClick={() => setStatus.mutate({ id: r.id, status: 'approved' })}
                    >Approve</button>
                  )}
                  {r.status !== 'outgoing' && (
                    <button
                      className="text-xs px-3 py-1.5 rounded border border-gorilla-accent/40 text-gorilla-accent hover:bg-gorilla-accent/10 transition-colors"
                      onClick={() => setStatus.mutate({ id: r.id, status: 'outgoing' })}
                    >Outgoing</button>
                  )}
                  {r.status !== 'pending' && (
                    <button
                      className="text-xs px-3 py-1.5 rounded border border-gorilla-border text-gorilla-muted hover:border-gorilla-muted transition-colors"
                      onClick={() => setStatus.mutate({ id: r.id, status: 'pending' })}
                    >Reset</button>
                  )}
                  <button
                    className="text-gorilla-danger text-xs px-3 py-1.5 rounded border border-gorilla-border hover:border-gorilla-danger transition-colors"
                    onClick={() => { if (confirm('Delete this report?')) del.mutate(r.id) }}
                  >Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
