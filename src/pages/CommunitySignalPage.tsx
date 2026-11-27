import React, { useState } from 'react';
import { 
  Radio, 
  MapPin, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Users, 
  ShieldAlert, 
  Filter, 
  Search, 
  ArrowRight,
  PhoneCall,
  UserCheck,
  Send,
  Plus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CommunityIncident, IncidentCategory, IncidentStatus } from '../types';

interface CommunitySignalPageProps {
  navigate: (route: string) => void;
}

export const CommunitySignalPage: React.FC<CommunitySignalPageProps> = ({ navigate }) => {
  const { 
    communityIncidents, 
    addCommunityIncident, 
    corroborateIncident, 
    updateIncidentStatus,
    assignIncident,
    currentUser 
  } = useApp();

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIncident, setSelectedIncident] = useState<CommunityIncident | null>(() => {
    return communityIncidents.length > 0 ? communityIncidents[0] : null;
  });

  // Report Modal / Form State
  const [showReportModal, setShowReportModal] = useState(false);
  const [formCategory, setFormCategory] = useState<IncidentCategory>('upi_qr_tampering');
  const [formUrgency, setFormUrgency] = useState<'Low' | 'Medium' | 'High' | 'Immediate'>('High');
  const [formTitle, setFormTitle] = useState('');
  const [formDistrict, setFormDistrict] = useState('Bengaluru Urban, Karnataka');
  const [formDescription, setFormDescription] = useState('');

  const filteredIncidents = communityIncidents.filter(inc => {
    const matchesCat = filterCategory === 'all' || inc.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || inc.status === filterStatus;
    const matchesQuery = searchQuery === '' || 
      inc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      inc.districtLocation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesStatus && matchesQuery;
  });

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) return;

    // Approximate district coordinate mapping
    const coordsMap: Record<string, [number, number]> = {
      'Bengaluru Urban, Karnataka': [12.9784, 77.6408],
      'South Delhi, Delhi NCR': [28.5355, 77.2410],
      'Pune, Maharashtra': [18.5204, 73.8567],
      'Hyderabad, Telangana': [17.3850, 78.4867],
      'Mumbai Suburban, Maharashtra': [19.0760, 72.8777]
    };

    const newIncident: CommunityIncident = {
      id: `inc-${Date.now()}`,
      userId: currentUser.id,
      authorName: currentUser.name,
      category: formCategory,
      urgency: formUrgency,
      title: formTitle,
      description: formDescription,
      districtLocation: formDistrict,
      coordinates: coordsMap[formDistrict] || [12.9784, 77.6408],
      reportedAt: new Date().toISOString(),
      status: 'Submitted',
      corroborationCount: 1,
      sanitizedIocs: [],
      timeline: [
        {
          timestamp: new Date().toISOString(),
          status: 'Submitted',
          note: 'Incident logged by citizen author.',
          actor: currentUser.name
        }
      ]
    };

    addCommunityIncident(newIncident);
    setSelectedIncident(newIncident);
    setShowReportModal(false);
    setFormTitle('');
    setFormDescription('');
  };

  const getStatusBadge = (status: IncidentStatus) => {
    switch (status) {
      case 'Corroborated': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Action Required': return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      case 'Under Review': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 'Resolved': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
      default: return 'text-slate-300 bg-slate-800 border-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider mb-1">
              <Radio className="h-4 w-4" />
              <span>MODULE D — COMMUNITYSIGNAL COORDINATION</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Community Threat Map & Incident Response
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Grassroots reporting with coarse district privacy boundaries, duplicate clustering, community corroboration, and assigned responder dispatch.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowReportModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Report Community Threat</span>
            </button>
          </div>
        </div>

        {/* Emergency Notice */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 text-slate-300">
            <PhoneCall className="h-5 w-5 text-rose-400 flex-shrink-0" />
            <div>
              <span className="font-bold text-white">Physical Emergency Warning: </span>
              <span>For immediate in-progress burglaries, physical extortion, or life emergencies, dial </span>
              <span className="font-bold font-mono text-rose-400">112 (National Emergency Helpline)</span>
              <span> directly. CommunitySignal does not replace police emergency dispatch.</span>
            </div>
          </div>
        </div>

        {/* Interactive District Map (Visual Canvas with Privacy Zones) */}
        <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-slate-300">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>Regional Incident Cluster Map (Coarse District Zones)</span>
            </div>
            <span className="text-[11px] text-slate-400">
              * Exact street coordinates are hidden to protect reporter anonymity.
            </span>
          </div>

          {/* SVG Map Canvas */}
          <div className="relative w-full h-64 sm:h-72 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center">
            {/* Grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-20" />
            
            {/* SVG India Map Representation with Cluster nodes */}
            <svg className="w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
              {/* Background outline */}
              <path 
                d="M 220 120 L 320 80 L 440 90 L 520 150 L 500 240 L 420 320 L 360 360 L 300 300 L 240 230 Z" 
                fill="#0f172a" 
                stroke="#1e293b" 
                strokeWidth="1.5" 
              />
              
              {/* Interactive Incident District Pins */}
              {communityIncidents.map((inc, idx) => {
                // Map approximate coordinates to SVG viewBox space
                const x = 320 + (inc.coordinates[1] - 75) * 20;
                const y = 300 - (inc.coordinates[0] - 12) * 12;
                const isSelected = selectedIncident?.id === inc.id;

                return (
                  <g 
                    key={inc.id} 
                    className="cursor-pointer group"
                    onClick={() => setSelectedIncident(inc)}
                  >
                    {/* Privacy radius circle */}
                    <circle 
                      cx={x} 
                      cy={y} 
                      r={isSelected ? "28" : "20"} 
                      fill={inc.urgency === 'Immediate' ? '#f43f5e' : inc.urgency === 'High' ? '#f59e0b' : '#06b6d4'} 
                      fillOpacity={isSelected ? "0.3" : "0.15"} 
                      stroke={inc.urgency === 'Immediate' ? '#f43f5e' : '#06b6d4'}
                      strokeWidth="1"
                      className="transition-all"
                    />

                    {/* Center point */}
                    <circle 
                      cx={x} 
                      cy={y} 
                      r={isSelected ? "6" : "4"} 
                      fill={inc.status === 'Corroborated' ? '#10b981' : '#f59e0b'}
                    />

                    {/* Label */}
                    <text 
                      x={x + 12} 
                      y={y + 4} 
                      fill="#e2e8f0" 
                      fontSize="10" 
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {inc.districtLocation.split(',')[0]} ({inc.corroborationCount})
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Map Legend */}
            <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-slate-800 p-2 rounded text-[10px] font-mono flex items-center gap-4">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400"></span> Corroborated (3+ reports)</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400"></span> Under Review</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400"></span> Action Required</span>
            </div>
          </div>
        </div>

        {/* 2-Column Incident List & Detail Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Filterable List */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Filter controls */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search incidents by district or threat keyword..."
                    className="w-full rounded bg-slate-950 border border-slate-800 pl-8 pr-3 py-1.5 text-xs text-white"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="rounded bg-slate-950 border border-slate-800 p-1.5 text-xs text-slate-300"
                  >
                    <option value="all">All Categories</option>
                    <option value="upi_qr_tampering">UPI QR Tampering</option>
                    <option value="digital_arrest_extortion">Digital Arrest Extortion</option>
                    <option value="phishing_wave">Phishing Waves</option>
                    <option value="sim_swap_telecom">SIM Swap Telecom</option>
                  </select>

                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="rounded bg-slate-950 border border-slate-800 p-1.5 text-xs text-slate-300"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Corroborated">Corroborated</option>
                    <option value="Action Required">Action Required</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List */}
            <div className="space-y-3">
              {filteredIncidents.map(inc => (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedIncident?.id === inc.id 
                      ? 'bg-slate-900 border-cyan-500/50 shadow-md shadow-cyan-950/30' 
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${getStatusBadge(inc.status)}`}>
                          {inc.status}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {inc.districtLocation}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white hover:text-cyan-400 transition-colors">
                        {inc.title}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2">
                        {inc.description}
                      </p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className="text-xs font-mono font-bold text-cyan-400">
                        {inc.corroborationCount} Corroborations
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1">
                        {new Date(inc.reportedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Selected Incident Detail & Actions */}
          <div className="lg:col-span-5 space-y-6">
            {selectedIncident ? (
              <div className="p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-5">
                
                <div className="border-b border-slate-800 pb-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                    <span>Incident #{selectedIncident.id}</span>
                    <span className={`px-2 py-0.5 rounded border text-[10px] ${getStatusBadge(selectedIncident.status)}`}>
                      {selectedIncident.status}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white mt-1">
                    {selectedIncident.title}
                  </h2>
                  <div className="text-xs text-slate-400 font-mono mt-1">
                    Location: <span className="text-slate-300">{selectedIncident.districtLocation}</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                    Report Description:
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded border border-slate-800">
                    {selectedIncident.description}
                  </p>
                </div>

                {/* Corroborate Action Button */}
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">Community Corroboration:</span>
                    <span className="font-mono text-emerald-400">{selectedIncident.corroborationCount} confirmed</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Have you noticed this exact pattern or message in your district? Corroborating promotes this threat to the local verified watch list.
                  </p>
                  <button
                    onClick={() => corroborateIncident(selectedIncident.id)}
                    className="w-full mt-2 py-2 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-colors cursor-pointer"
                  >
                    + Corroborate This Incident (I Encountered This)
                  </button>
                </div>

                {/* Moderator / Coordinator Assignment Controls */}
                {['coordinator', 'analyst', 'admin'].includes(currentUser.role) && (
                  <div className="p-4 rounded-lg bg-cyan-950/20 border border-cyan-800/40 space-y-3">
                    <div className="text-xs font-bold text-cyan-300 uppercase tracking-wider font-mono">
                      Coordinator Actions ({currentUser.role})
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Assign Partner:</label>
                        <button
                          onClick={() => assignIncident(selectedIncident.id, currentUser.name, currentUser.role)}
                          className="w-full py-1.5 px-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                        >
                          Assign to Me
                        </button>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Set Resolution:</label>
                        <button
                          onClick={() => updateIncidentStatus(selectedIncident.id, 'Resolved', 'Verified neutralized by local team')}
                          className="w-full py-1.5 px-2 rounded bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400"
                        >
                          Mark Resolved
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Timeline */}
                <div>
                  <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2 font-mono">
                    Incident Response Timeline:
                  </div>
                  <div className="space-y-2 border-l border-slate-800 pl-3">
                    {selectedIncident.timeline.map((item, i) => (
                      <div key={i} className="text-xs space-y-0.5">
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                          <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                          <span>·</span>
                          <span className="text-cyan-400">{item.actor}</span>
                        </div>
                        <div className="text-slate-300 font-medium">{item.note}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-400">
                Select an incident from the list or map.
              </div>
            )}
          </div>

        </div>

        {/* Modal: New Community Report Form */}
        {showReportModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">Log Community Threat Report</h3>
                <button 
                  onClick={() => setShowReportModal(false)}
                  className="text-slate-400 hover:text-white text-xs"
                >
                  ✕ Close
                </button>
              </div>

              <form onSubmit={handleCreateReport} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Incident Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  >
                    <option value="upi_qr_tampering">Tampered Retail QR Code / Sticker</option>
                    <option value="digital_arrest_extortion">Digital Arrest Extortion Scheme</option>
                    <option value="phishing_wave">Bulk SMS Phishing (Electricity / SIM)</option>
                    <option value="sim_swap_telecom">SIM Swap / Telecom Takeover</option>
                    <option value="ransomware_outage">Clinic / Hospital Ransomware Outage</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">District / City (Coarse Privacy Region)</label>
                  <select
                    value={formDistrict}
                    onChange={(e) => setFormDistrict(e.target.value)}
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  >
                    <option>Bengaluru Urban, Karnataka</option>
                    <option>South Delhi, Delhi NCR</option>
                    <option>Pune, Maharashtra</option>
                    <option>Hyderabad, Telangana</option>
                    <option>Mumbai Suburban, Maharashtra</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Title / Brief Summary</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Counterfeit QR sticker discovered at market checkout..."
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Details & Observed Behavior</label>
                  <textarea
                    rows={4}
                    required
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Describe what happened. Do not include your personal home address or sensitive passwords..."
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white font-mono"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-4 py-2 rounded bg-slate-800 text-slate-300 hover:bg-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold"
                  >
                    Submit Report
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
