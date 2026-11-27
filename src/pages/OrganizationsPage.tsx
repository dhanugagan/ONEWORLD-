import React, { useState } from 'react';
import { Building2, Users, ShieldCheck, Plus, ArrowRight, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Organization } from '../types';

interface OrganizationsPageProps {
  navigate: (route: string) => void;
}

export const OrganizationsPage: React.FC<OrganizationsPageProps> = ({ navigate }) => {
  const { activeOrg, setActiveOrg, assessments } = useApp();

  const [orgList, setOrgList] = useState<Organization[]>([
    activeOrg,
    {
      id: 'org-02',
      name: 'St. Jude Primary & Secondary School',
      type: 'School / Education',
      size: '51-200 staff',
      contactPerson: 'Sister Mary Pinto',
      contactEmail: 'admin@stjudeschool.edu.in',
      hygieneScore: 82,
      lastAssessmentDate: '2026-03-10T09:00:00Z',
      findingsCount: 2,
      openRemediations: 1
    },
    {
      id: 'org-03',
      name: 'CivicHope Child Welfare Trust',
      type: 'NGO / Civic',
      size: '1-10 staff',
      contactPerson: 'Deepak Nair',
      contactEmail: 'deepak@civichope.org',
      hygieneScore: 54,
      lastAssessmentDate: '2026-02-28T14:00:00Z',
      findingsCount: 6,
      openRemediations: 4
    }
  ]);

  const [showNewModal, setShowNewModal] = useState(false);
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgType, setNewOrgType] = useState<Organization['type']>('Small Business');
  const [newOrgSize, setNewOrgSize] = useState<Organization['size']>('1-10 staff');

  const handleCreateOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrgName.trim()) return;

    const newOrg: Organization = {
      id: `org-${Date.now()}`,
      name: newOrgName,
      type: newOrgType,
      size: newOrgSize,
      contactPerson: 'Workspace Admin',
      contactEmail: 'admin@workspace.local',
      hygieneScore: 40,
      findingsCount: 0,
      openRemediations: 0
    };

    setOrgList([...orgList, newOrg]);
    setActiveOrg(newOrg);
    setShowNewModal(false);
    setNewOrgName('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1">
              <Building2 className="h-4 w-4" />
              <span>ORGANIZATION WORKSPACE REGISTRY</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Small Organization Workspaces
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Manage security audits for schools, community health clinics, non-profits, and micro-enterprises.
            </p>
          </div>

          <button
            onClick={() => setShowNewModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Register New Organization</span>
          </button>
        </div>

        {/* Organizations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {orgList.map(org => {
            const isActive = activeOrg.id === org.id;
            return (
              <div 
                key={org.id}
                className={`p-6 rounded-xl border transition-all flex flex-col justify-between ${
                  isActive ? 'bg-slate-900 border-cyan-500/60 shadow-lg shadow-cyan-950/20' : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white">{org.name}</h3>
                      <div className="text-xs text-slate-400 font-mono mt-0.5">{org.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono font-bold text-emerald-400">
                        {org.hygieneScore}/100
                      </div>
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Hygiene</div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1">
                    <div>Staff Size: <span className="text-slate-300">{org.size}</span></div>
                    <div>Contact: <span className="text-slate-300">{org.contactPerson}</span></div>
                    <div>Open Remediations: <span className="text-amber-400 font-mono">{org.openRemediations}</span></div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                  {isActive ? (
                    <span className="text-xs font-semibold text-cyan-400">
                      ✓ Active Workspace
                    </span>
                  ) : (
                    <button
                      onClick={() => setActiveOrg(org)}
                      className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                    >
                      Switch to Workspace
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setActiveOrg(org);
                      navigate('/cybercare');
                    }}
                    className="text-xs text-slate-400 hover:text-white font-semibold flex items-center gap-1"
                  >
                    <span>Audit Workspace</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal: Add Org */}
        {showNewModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">Register Organization Workspace</h3>
                <button onClick={() => setShowNewModal(false)} className="text-slate-400 hover:text-white text-xs">
                  ✕ Close
                </button>
              </div>

              <form onSubmit={handleCreateOrg} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Organization Name</label>
                  <input
                    type="text"
                    required
                    value={newOrgName}
                    onChange={(e) => setNewOrgName(e.target.value)}
                    placeholder="e.g. Apex Community Eye Clinic"
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Organization Type</label>
                  <select
                    value={newOrgType}
                    onChange={(e) => setNewOrgType(e.target.value as any)}
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  >
                    <option>Clinic / Healthcare</option>
                    <option>School / Education</option>
                    <option>Small Business</option>
                    <option>NGO / Civic</option>
                    <option>Startup</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Staff Size</label>
                  <select
                    value={newOrgSize}
                    onChange={(e) => setNewOrgSize(e.target.value as any)}
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  >
                    <option>1-10 staff</option>
                    <option>11-50 staff</option>
                    <option>51-200 staff</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewModal(false)}
                    className="px-4 py-2 rounded bg-slate-800 text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-cyan-500 text-slate-950 font-bold"
                  >
                    Register Workspace
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
