export type UserRole = 'citizen' | 'org_lead' | 'analyst' | 'coordinator' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  avatar?: string;
  reputationScore: number;
}

export type RiskLevel = 'Low' | 'Moderate' | 'High' | 'Critical';

export interface ThreatIndicator {
  id: string;
  type: 'url' | 'phone' | 'email' | 'payment_handle' | 'sms_header' | 'phrase' | 'hash' | 'ip' | 'campaign_fingerprint';
  value: string; // Sanitized or defanged (e.g. hxxps:// or masked phone)
  rawType?: string;
  confidence: number;
  firstSeen: string;
  lastSeen: string;
  occurrences: number;
  sourceModule: 'scamshield' | 'cybercare' | 'identityguard' | 'communitysignal' | 'collectivedefense';
  sourceReportId?: string;
  verified: boolean;
  notes?: string;
}

export interface ScamAnalysisResult {
  riskLevel: RiskLevel;
  confidenceScore: number;
  category: string;
  observableEvidence: string[];
  urgencyManipulation: boolean;
  paymentManipulation: boolean;
  impersonationDetected: string | null;
  rationale: string;
  uncertaintyNotice: string;
  recommendedSteps: string[];
  officialReporting: {
    indiaHelpline: string;
    indiaPortal: string;
    goldenHourWarning: string;
    sancharSaathiChakshu: string;
  };
}

export interface ScamReport {
  id: string;
  userId: string;
  userName: string;
  timestamp: string;
  inputType: 'sms' | 'email' | 'url' | 'job_offer' | 'payment_request' | 'screenshot';
  rawSnippet: string;
  indicators: Array<{ type: string; value: string }>;
  analysis: ScamAnalysisResult;
  status: 'Draft' | 'Analyzed' | 'Reported' | 'Sanitized_Shared' | 'Resolved';
  consentShared: boolean;
  timeline: Array<{
    timestamp: string;
    stage: string;
    description: string;
  }>;
}

export type AssessmentDomain = 
  | 'account_security'
  | 'access_permissions'
  | 'backups_resilience'
  | 'phishing_preparedness'
  | 'device_protection'
  | 'data_handling';

export interface AssessmentQuestion {
  id: string;
  domain: AssessmentDomain;
  question: string;
  description: string;
  weight: number; // 1 to 5
  remediationTitle: string;
  remediationStep: string;
  severityIfFailed: RiskLevel;
}

export interface Finding {
  id: string;
  domain: AssessmentDomain;
  title: string;
  severity: RiskLevel;
  evidence: string;
  remediationStep: string;
  completed: boolean;
  completedAt?: string;
}

export interface CyberAssessment {
  id: string;
  orgId: string;
  orgName: string;
  assessedAt: string;
  score: number; // 0 - 100
  domainScores: Record<AssessmentDomain, number>;
  answers: Record<string, boolean>; // questionId -> compliant
  findings: Finding[];
  status: 'In Progress' | 'Completed' | 'Reassessed';
  assessorName: string;
}

export interface Organization {
  id: string;
  name: string;
  type: 'Clinic / Healthcare' | 'School / Education' | 'Small Business' | 'NGO / Civic' | 'Startup';
  size: '1-10 staff' | '11-50 staff' | '51-200 staff';
  contactPerson: string;
  contactEmail: string;
  hygieneScore: number;
  lastAssessmentDate?: string;
  findingsCount: number;
  openRemediations: number;
}

export interface ImpersonationCase {
  id: string;
  userId: string;
  createdAt: string;
  scenario: 'family_emergency' | 'digital_arrest' | 'executive_wire' | 'student_grant' | 'job_recruitment' | 'other';
  claimedIdentity: string;
  channel: 'WhatsApp' | 'Telegram' | 'Phone Call' | 'Email' | 'LinkedIn' | 'SMS' | 'In Person';
  messageContent: string;
  suspicionLevel: RiskLevel;
  confidenceScore: number;
  manipulationTechniques: string[];
  observableInconsistencies: string[];
  counterEvidence: string[];
  verificationChecklist: Array<{
    id: string;
    step: string;
    done: boolean;
    notes?: string;
  }>;
  evidencePreserved: {
    screenshotsLogged: boolean;
    callTimestampsRecorded: boolean;
    transactionReceiptsKept: boolean;
    headersSaved: boolean;
  };
  deepfakeNotice: string;
  status: 'Active Investigation' | 'Verified Impersonator' | 'False Alarm / Verified Legitimate' | 'Escalated to Cyber Cell';
}

export type IncidentCategory = 
  | 'phishing_wave'
  | 'digital_arrest_extortion'
  | 'upi_qr_tampering'
  | 'sim_swap_telecom'
  | 'ransomware_outage'
  | 'social_media_hijack'
  | 'physical_emergency';

export type IncidentStatus = 
  | 'Submitted'
  | 'Under Review'
  | 'Corroborated'
  | 'Action Required'
  | 'Resolved'
  | 'Rejected';

export interface CommunityIncident {
  id: string;
  userId: string;
  authorName: string;
  category: IncidentCategory;
  urgency: 'Low' | 'Medium' | 'High' | 'Immediate';
  title: string;
  description: string;
  districtLocation: string; // District/City level only (privacy preserving)
  coordinates: [number, number]; // [lat, lng] approximate centroid
  reportedAt: string;
  status: IncidentStatus;
  corroborationCount: number;
  userCorroborated?: boolean;
  assignedTo?: string | null;
  assignedRole?: string | null;
  duplicateOfId?: string | null;
  sanitizedIocs: string[];
  timeline: Array<{
    timestamp: string;
    status: IncidentStatus;
    note: string;
    actor: string;
  }>;
}

export interface ThreatAdvisory {
  id: string;
  title: string;
  category: string;
  mitreTechnique: string;
  severity: RiskLevel;
  freshness: 'Current' | 'Monitoring' | 'Archived';
  reviewStatus: 'Proposed' | 'Reviewed' | 'Verified';
  sanitizedIndicators: string[];
  targetSectors: string[];
  defensePlaybook: string[];
  provenance: string;
  confidence: number;
  relatedReportCount: number;
  publishedAt: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: UserRole;
  action: string;
  targetType: string;
  targetId: string;
  details: string;
}

export interface NotificationItem {
  id: string;
  timestamp: string;
  title: string;
  message: string;
  type: 'threat' | 'case' | 'assessment' | 'system' | 'moderation';
  read: boolean;
  link?: string;
}

export interface SecurityServiceProvider {
  id: string;
  name: string;
  type: 'CERT-In Empanelled Auditor' | 'Community Cyber Volunteer' | 'MSME Defense Clinic' | 'Non-Profit Legal Aid';
  location: string;
  verifiedBadge: boolean;
  specialization: string[];
  contactMethod: string;
}

// -------------------------------------------------------------
// PHASE 4: ADVANCED THREAT INTELLIGENCE & CORRELATION MODELS
// -------------------------------------------------------------

export type SourceReliabilityCode = 
  | 'A_Completely_Reliable'
  | 'B_Usually_Reliable'
  | 'C_Fairly_Reliable'
  | 'D_Not_Usually_Reliable'
  | 'E_Unreliable'
  | 'F_Cannot_Judge';

export type IntelligenceVerificationStatus = 
  | 'unverified_report'
  | 'heuristically_flagged'
  | 'analyst_confirmed'
  | 'law_enforcement_corroborated';

export interface ThreatCorrelation {
  id: string;
  targetIndicatorId: string;
  targetValue: string;
  matchedIndicatorId: string;
  matchedValue: string;
  matchedFeature: 'domain_cluster' | 'phone_prefix' | 'payment_handle' | 'sms_header' | 'exact_canonical' | 'subnet_cluster' | 'hash_match' | 'fingerprint_overlap';
  sourceModules: Array<'scamshield' | 'cybercare' | 'identityguard' | 'communitysignal' | 'collectivedefense'>;
  timeWindowDays: number;
  correlationStrength: number; // 0-100
  threatSeverity: RiskLevel;
  evidenceConfidence: number; // 0-100
  sourceReliability: SourceReliabilityCode;
  verificationStatus: IntelligenceVerificationStatus;
  methodologyVersion: string;
  explanation: string;
  contributingSignals: string[];
  recordsCompared: number;
  recordsExcludedByConsent: number;
  isAnalystConfirmed: boolean;
  analystReviewNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface MitreMapping {
  techniqueId: string; // e.g. T1566.002
  techniqueName: string;
  tactic: string;
  evidenceLevel: 'Observed Behavior' | 'Suspected Behavior' | 'Educational Example';
  observedEvidenceDescription: string;
  officialReference: string;
  url: string;
}

export interface DefensivePlaybook {
  id: string;
  topic: 'qr_tampering' | 'credential_phishing' | 'digital_arrest' | 'clinic_ransomware' | 'org_account_compromise' | 'suspicious_payment';
  title: string;
  targetAudience: string[];
  severity: RiskLevel;
  observableWarningSigns: string[];
  immediateSafeActions: string[];
  containmentSteps: string[];
  evidencePreservation: string[];
  accountRecovery: string[];
  officialReporting: {
    portal: string;
    helpline: string;
    guidelines: string;
  };
  escalationCriteria: string[];
  limitations: string;
  lastReviewedAt: string;
  reviewedBy: string;
}

export interface Stix21Bundle {
  type: 'bundle';
  id: string;
  spec_version: '2.1';
  objects: Array<{
    type: string;
    id: string;
    spec_version?: string;
    created?: string;
    modified?: string;
    name?: string;
    pattern?: string;
    pattern_type?: string;
    pattern_version?: string;
    valid_from?: string;
    confidence?: number;
    labels?: string[];
    description?: string;
    relationship_type?: string;
    source_ref?: string;
    target_ref?: string;
    [key: string]: any;
  }>;
}
