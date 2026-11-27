import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Search, 
  Eye, 
  Lock, 
  SlidersHorizontal,
  User
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface AdminPageProps {
  navigate: (route: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ navigate }) => {
  const { 
    currentUser, 
    setCurrentRole, 
    auditLogs, 
    threatIndicators, 
    communityIncidents, 
    threatAdvisories,
    logAuditAction
  } = useApp();

  const [activeTab, setActiveTab] = useState<'audit' | 'queue' | 'indicators' | 'reviews'>('audit');
  const [logFilter, setLogFilter] = useState('');

  const filteredLogs = auditLogs.filter(l => {
    return l.action.toLowerCase().includes(logFilter.toLowerCase()) ||
           l.actor.toLowerCase().includes(logFilter.toLowerCase()) ||
           l.details.toLowerCase().includes(logFilter.toLowerCase());
  });

  const pendingIncidents = communityIncidents.filter(i => i.status === 'Submitted' || i.status === 'Under Review');
  const reviewLogs = auditLogs.filter(l => l.action === 'ANALYST_REVIEW_DECISION' || l.action === 'CORRELATION_QUERY');

  const handleApproveIncident = (id: string) => {
    logAuditAction('ADMIN_APPROVE_INCIDENT', 'CommunityIncident', id, 'Approved community report for priority dispatch.');
    alert(`Incident #${id} escalated and approved by Admin.`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
              <ShieldCheck className="h-4 w-4" />
              <span>GOVERNANCE & AUDIT CONTROLS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Platform Administration & Trust Log
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Immutable audit trails, community incident moderation, and analyst verification queues.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono">
              <span className="text-slate-400">Current Role: </span>
              <span className="font-bold text-cyan-400 capitalize">{currentUser.role}</span>
            </div>
            <div className="flex items-center gap-2">
              {currentUser.role !== 'admin' && (
                <button
                  onClick={() => setCurrentRole('admin')}
                  className="px-3 py-1.5 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
                >
                  Switch to Admin
                </button>
              )}
              {currentUser.role !== 'analyst' && (
                <button
                  onClick={() => setCurrentRole('analyst')}
                  className="px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                >
                  Switch to Analyst
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Governance Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'audit' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Auditable System Log ({auditLogs.length} events)
          </button>
          <button
            onClick={() => setActiveTab('queue')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'queue' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Incident Moderation Queue ({pendingIncidents.length} pending)
          </button>
          <button
            onClick={() => setActiveTab('indicators')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'indicators' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Threat Indicators Catalog ({threatIndicators.length} records)
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'reviews' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Analyst Verification Actions ({reviewLogs.length})
          </button>
        </div>

        {/* Tab 1: System Audit Log */}
        {activeTab === 'audit' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  value={logFilter}
                  onChange={(e) => setLogFilter(e.target.value)}
                  placeholder="Filter audit events by actor, action, or target..."
                  className="w-full rounded bg-slate-950 border border-slate-800 pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500"
                />
              </div>

              <div className="text-xs text-slate-400 font-mono">
                Showing {filteredLogs.length} auditable events
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/80 border border-slate-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase">
                    <tr>
                      <th className="p-3.5">Timestamp</th>
                      <th className="p-3.5">Actor & Role</th>
                      <th className="p-3.5">Action Code</th>
                      <th className="p-3.5">Target Entity</th>
                      <th className="p-3.5">Audit Event Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {filteredLogs.map(log => (
                      <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3.5 text-slate-400 whitespace-nowrap">
                          {new Date(log.timestamp).toLocaleTimeString()} · {new Date(log.timestamp).toLocaleDateString()}
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          <span className="text-white font-bold">{log.actor}</span>
                          <span className="text-slate-500 ml-1">({log.actorRole})</span>
                        </td>
                        <td className="p-3.5 whitespace-nowrap text-cyan-400 font-bold">
                          {log.action}
                        </td>
                        <td className="p-3.5 whitespace-nowrap text-slate-300">
                          {log.targetType} <span className="text-slate-500">[{log.targetId.slice(-6)}]</span>
                        </td>
                        <td className="p-3.5 text-slate-300 font-sans">
                          {log.details}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Moderation Queue */}
        {activeTab === 'queue' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              Community threat reports awaiting review or liaison escalation:
            </div>

            <div className="space-y-3">
              {pendingIncidents.map(inc => (
                <div key={inc.id} className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <span>Incident #{inc.id}</span>
                        <span>·</span>
                        <span className="text-cyan-400">{inc.districtLocation}</span>
                      </div>
                      <h3 className="text-base font-bold text-white mt-1">{inc.title}</h3>
                      <p className="text-xs text-slate-300 mt-1">{inc.description}</p>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleApproveIncident(inc.id)}
                        className="px-3 py-1.5 rounded bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
                      >
                        Approve & Route
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Indicators Catalog */}
        {activeTab === 'indicators' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              Sanitized IOC registry with source attribution and occurrence counters:
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {threatIndicators.map(ioc => (
                <div key={ioc.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-cyan-400 uppercase">{ioc.type}</span>
                    <span className="text-emerald-400 font-bold">{ioc.occurrences} sightings</span>
                  </div>
                  <div className="font-mono font-bold text-white text-sm break-all">
                    {ioc.value}
                  </div>
                  <div className="text-slate-400">{ioc.notes}</div>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>Source: {ioc.sourceModule}</span>
                    <span>Confidence: {ioc.confidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Analyst Verification Actions */}
        {activeTab === 'reviews' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
              <span>Immutable record of authorized analyst decisions and correlation executions:</span>
              <span className="font-mono text-cyan-400">{reviewLogs.length} logged actions</span>
            </div>

            {reviewLogs.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/60 rounded-xl border border-slate-800 text-slate-400 text-xs">
                No analyst verification actions recorded yet. Perform a correlation review in the CollectiveDefense module to see entries here.
              </div>
            ) : (
              <div className="space-y-3">
                {reviewLogs.map(log => (
                  <div key={log.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center justify-between font-mono">
                      <span className="text-cyan-400 font-bold">{log.action}</span>
                      <span className="text-slate-500">{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                    <div className="text-slate-200">
                      <strong>Actor:</strong> {log.actor} ({log.actorRole}) · <strong>Target:</strong> {log.targetType} ({log.targetId})
                    </div>
                    <p className="text-slate-300 bg-slate-950 p-2.5 rounded border border-slate-800/80 font-mono">
                      {log.details}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
