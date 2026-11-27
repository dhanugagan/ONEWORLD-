import { 
  AssessmentQuestion, 
  ThreatAdvisory, 
  SecurityServiceProvider, 
  CommunityIncident, 
  ThreatIndicator,
  Organization,
  ScamReport,
  ImpersonationCase,
  AuditEvent
} from '../types';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // 1. Account Security
  {
    id: 'q_acc_1',
    domain: 'account_security',
    question: 'Is Multi-Factor Authentication (MFA) strictly enforced for all email, cloud storage, and administrative accounts?',
    description: 'Requires an authenticator app, hardware key, or SMS verification for all logins.',
    weight: 5,
    remediationTitle: 'Enforce Mandatory MFA for All Staff',
    remediationStep: 'Enable tenant-wide MFA in Google Workspace, Microsoft 365, or identity portal. Prohibit passwords-only access.',
    severityIfFailed: 'Critical'
  },
  {
    id: 'q_acc_2',
    domain: 'account_security',
    question: 'Are unique, manager-stored passwords used instead of shared or written passwords?',
    description: 'Each staff member uses an organization password manager rather than browser autofill or sticky notes.',
    weight: 3,
    remediationTitle: 'Deploy Organization Password Vault',
    remediationStep: 'Adopt Bitwarden or 1Password for Teams. Audit and eliminate shared generic accounts.',
    severityIfFailed: 'High'
  },
  {
    id: 'q_acc_3',
    domain: 'account_security',
    question: 'Are former employees or contractor credentials revoked within 24 hours of separation?',
    description: 'Offboarding protocol instantly disables active sessions, cloud drives, and email accounts.',
    weight: 4,
    remediationTitle: 'Standardize 24-Hour Offboarding Checklist',
    remediationStep: 'Create a single-click access termination checklist covering email, cloud drives, banking portals, and messaging apps.',
    severityIfFailed: 'High'
  },

  // 2. Access Permissions
  {
    id: 'q_perm_1',
    domain: 'access_permissions',
    question: 'Is access to sensitive financial, medical, or student records restricted by Least Privilege (role-based)?',
    description: 'Staff only access the folders and records strictly required for their day-to-day duties.',
    weight: 4,
    remediationTitle: 'Audit & Enforce Principle of Least Privilege',
    remediationStep: 'Review Google Drive / OneDrive shared drives. Revoke public or organization-wide edit access to finance and medical records.',
    severityIfFailed: 'High'
  },
  {
    id: 'q_perm_2',
    domain: 'access_permissions',
    question: 'Are administrative privileges restricted from daily web browsing and email checking accounts?',
    description: 'Admin accounts are separate from day-to-day email/browsing accounts to limit malware damage.',
    weight: 3,
    remediationTitle: 'Separate Admin and Daily Accounts',
    remediationStep: 'Create dedicated admin accounts (e.g. admin-john@) with heightened logging; use regular accounts for daily work.',
    severityIfFailed: 'Moderate'
  },

  // 3. Backups & Resilience
  {
    id: 'q_bck_1',
    domain: 'backups_resilience',
    question: 'Are critical databases and operational records backed up following the 3-2-1 rule (with at least 1 immutable/offline copy)?',
    description: '3 copies, on 2 different media, with 1 offline or cloud immutable copy resistant to ransomware.',
    weight: 5,
    remediationTitle: 'Implement 3-2-1 Immutable Offline Backup',
    remediationStep: 'Set up automated daily cloud backup with version retention and keep an air-gapped weekly encrypted external drive.',
    severityIfFailed: 'Critical'
  },
  {
    id: 'q_bck_2',
    domain: 'backups_resilience',
    question: 'Has a simulated data restoration test been performed and verified in the past 6 months?',
    description: 'Untested backups often fail silently due to corrupt databases or missing decryption keys.',
    weight: 4,
    remediationTitle: 'Conduct Semi-Annual Backup Recovery Drill',
    remediationStep: 'Schedule a quarterly drill to restore a random patient/student file or financial ledger onto an isolated test system.',
    severityIfFailed: 'High'
  },

  // 4. Phishing Preparedness
  {
    id: 'q_phi_1',
    domain: 'phishing_preparedness',
    question: 'Are SPF, DKIM, and DMARC email authentication records configured on your organization domain?',
    description: 'Prevents scammers from spoofing your exact school/clinic email address to send fake requests.',
    weight: 4,
    remediationTitle: 'Configure SPF, DKIM, and DMARC DNS Records',
    remediationStep: 'Add TXT DNS records for SPF and DKIM. Set DMARC policy initially to p=none, then escalate to p=quarantine.',
    severityIfFailed: 'High'
  },
  {
    id: 'q_phi_2',
    domain: 'phishing_preparedness',
    question: 'Does your team follow a mandatory verbal/in-person verification protocol before paying new vendor accounts or changing bank details?',
    description: 'Dual-approval out-of-band check prevents business email compromise (BEC) wire fraud.',
    weight: 5,
    remediationTitle: 'Establish Verbal Vendor Verification Protocol',
    remediationStep: 'Require finance staff to call the vendor on a pre-existing trusted landline before altering any UPI or bank account.',
    severityIfFailed: 'Critical'
  },

  // 5. Device Protection
  {
    id: 'q_dev_1',
    domain: 'device_protection',
    question: 'Are automatic operating system and security updates enabled across all staff computers and phones?',
    description: 'Patches known vulnerabilities exploited by commodity exploit kits and infostealers.',
    weight: 4,
    remediationTitle: 'Turn On Automatic OS & Browser Updates',
    remediationStep: 'Enable automatic Windows/macOS/Chrome OS update policies. Verify that end-of-life operating systems are retired.',
    severityIfFailed: 'High'
  },
  {
    id: 'q_dev_2',
    domain: 'device_protection',
    question: 'Is full-disk encryption (BitLocker / FileVault) enabled on all laptops containing organization data?',
    description: 'Ensures that if a laptop or tablet is lost or stolen, patient/client data cannot be read.',
    weight: 4,
    remediationTitle: 'Enable BitLocker or FileVault Full-Disk Encryption',
    remediationStep: 'Turn on device encryption in Windows settings or Mac FileVault and securely archive recovery keys.',
    severityIfFailed: 'High'
  },

  // 6. Data Handling & Privacy
  {
    id: 'q_dat_1',
    domain: 'data_handling',
    question: 'Is personally identifiable citizen, patient, or student data redacted before sharing in external messaging groups (e.g. WhatsApp)?',
    description: 'Prevents leakage of Aadhaar, medical diagnoses, or financial statements in insecure chat channels.',
    weight: 4,
    remediationTitle: 'Prohibit Unencrypted PII Sharing on Chat Apps',
    remediationStep: 'Publish internal guidance prohibiting posting raw patient records or Aadhaar numbers in open group chats.',
    severityIfFailed: 'High'
  },
  {
    id: 'q_dat_2',
    domain: 'data_handling',
    question: 'Do you maintain an updated asset inventory of where sensitive records, databases, and customer files are stored?',
    description: 'Knowing where your data resides is essential for incident containment and Indian DPDP Act compliance.',
    weight: 3,
    remediationTitle: 'Create Simple Data Asset Inventory',
    remediationStep: 'Document the 5 to 10 core repositories (e.g. EHR database, Tally ledger, Google Drive) and their designated custodians.',
    severityIfFailed: 'Moderate'
  }
];

export const INITIAL_THREAT_ADVISORIES: ThreatAdvisory[] = [
  {
    id: 'adv-2026-001',
    title: 'Extortion via "Digital Arrest" & Fake Law Enforcement Video Calls',
    category: 'Impersonation Extortion',
    mitreTechnique: 'T1656 Impersonation / Social Engineering',
    severity: 'Critical',
    freshness: 'Current',
    reviewStatus: 'Verified',
    sanitizedIndicators: [
      'fake-cbi-warrant[.]pdf',
      '+91-98711***** (Skype Display: CBI Cyber Crime Branch)',
      'trai-verification-notice[.]live'
    ],
    targetSectors: ['Senior Citizens', 'Educators', 'Independent Professionals', 'Homemakers'],
    defensePlaybook: [
      'Law enforcement, police, CBI, ED, and judges NEVER conduct legal arrest proceedings over Skype, WhatsApp, or video calls.',
      'Immediately disconnect the call. Do not transfer any "verification deposit" or "court bond" to any account.',
      'Report caller number to Cyber Crime Helpline 1930 and DoT Chakshu portal immediately.',
      'Notify local police station in person if intimidation persists.'
    ],
    provenance: 'Corroborated across 14 ONEWORLD citizen reports and Indian Cyber Crime Coordination Centre (I4C) alerts.',
    confidence: 96,
    relatedReportCount: 14,
    publishedAt: '2026-03-20T10:00:00Z'
  },
  {
    id: 'adv-2026-002',
    title: 'Deceptive QR Code Sticker Tampering at Retail Checkout Counters',
    category: 'Payment Manipulation',
    mitreTechnique: 'T1204 User Execution / Physical Overlay',
    severity: 'High',
    freshness: 'Current',
    reviewStatus: 'Verified',
    sanitizedIndicators: [
      'paytm-merchant9928@fakeupi',
      'scan-qr-billpay[.]top'
    ],
    targetSectors: ['Small Retailers', 'Cafes', 'Grocery Stores', 'Pharmacies'],
    defensePlaybook: [
      'Inspect physical QR code stands daily for unauthorized stickers pasted over legitimate merchant QR codes.',
      'Enable instant audio soundbox confirmation for every inbound transaction.',
      'Train cashier staff to match soundbox announcement before letting customers depart.'
    ],
    provenance: 'Documented by CyberCare MSME clinics in Bengaluru & Pune merchant guilds.',
    confidence: 92,
    relatedReportCount: 8,
    publishedAt: '2026-03-15T14:30:00Z'
  },
  {
    id: 'adv-2026-003',
    title: 'Telegram "YouTube Review / Hotel Rating" Part-Time Job Trap',
    category: 'Financial Phishing',
    mitreTechnique: 'T1566 Phishing / Advanced Advance-Fee',
    severity: 'High',
    freshness: 'Current',
    reviewStatus: 'Verified',
    sanitizedIndicators: [
      't[.]me/vip_task_review_92',
      'hxxps://taskearn-matrix[.]click',
      'crypto-usdt-escrow-deposit[.]xyz'
    ],
    targetSectors: ['College Students', 'Job Seekers', 'Young Graduates'],
    defensePlaybook: [
      'Legitimate firms never require candidates to deposit "security fees" or "prepaid task funds" to unlock commissions.',
      'Initial ₹150-₹500 payouts are calculated baits designed to build false trust before demanding ₹50,000+ deposits.',
      'Cease all contact immediately upon being asked to deposit money to withdraw earned balances.'
    ],
    provenance: 'Analyzed via ScamShield AI and corroborated by volunteer cyber cell triage.',
    confidence: 98,
    relatedReportCount: 29,
    publishedAt: '2026-03-01T08:15:00Z'
  },
  {
    id: 'adv-2026-004',
    title: 'Healthcare Clinic Ransomware & Unpatched RDP Infiltration',
    category: 'Ransomware / Infrastructure',
    mitreTechnique: 'T1133 External Remote Services',
    severity: 'Critical',
    freshness: 'Monitoring',
    reviewStatus: 'Verified',
    sanitizedIndicators: [
      'rdp-port-3389-exposed',
      'lockbit-emr-ransom-note[.]txt'
    ],
    targetSectors: ['Clinics', 'Diagnostic Labs', 'Small Hospitals'],
    defensePlaybook: [
      'Disable direct internet-facing Remote Desktop Protocol (RDP) on diagnostic servers.',
      'Implement VPN or Tailscale with MFA for telemedicine and radiologist remote connections.',
      'Verify daily offline backup of Electronic Health Record (EHR) database.'
    ],
    provenance: 'CyberCare field remediation report from 3 regional clinic networks.',
    confidence: 94,
    relatedReportCount: 5,
    publishedAt: '2026-02-18T16:00:00Z'
  }
];

export const INITIAL_COMMUNITY_INCIDENTS: CommunityIncident[] = [
  {
    id: 'inc-901',
    userId: 'usr-101',
    authorName: 'Ramesh K. (Retailer)',
    category: 'upi_qr_tampering',
    urgency: 'High',
    title: 'Tampered QR sticker discovered on billing stand at Indiranagar market',
    description: 'Found a counterfeit plastic sticker pasted cleanly over the official merchant QR stand. Customer payment was routed to an unauthorized personal UPI VPA.',
    districtLocation: 'Bengaluru Urban, Karnataka',
    coordinates: [12.9784, 77.6408],
    reportedAt: '2026-03-24T09:12:00Z',
    status: 'Corroborated',
    corroborationCount: 4,
    assignedTo: 'Vikram Joshi (Merchant Guild Volunteer)',
    assignedRole: 'coordinator',
    sanitizedIocs: ['qr-overlay-merchant-vpa@okhdfc'],
    timeline: [
      { timestamp: '2026-03-24T09:12:00Z', status: 'Submitted', note: 'Incident logged with photograph of overlay sticker.', actor: 'Ramesh K.' },
      { timestamp: '2026-03-24T10:05:00Z', status: 'Under Review', note: 'Assigned to market coordinator for merchant sweep.', actor: 'System' },
      { timestamp: '2026-03-24T11:40:00Z', status: 'Corroborated', note: 'Two adjacent shop owners reported identical sticker font.', actor: 'Vikram Joshi' }
    ]
  },
  {
    id: 'inc-902',
    userId: 'usr-102',
    authorName: 'Dr. Sunita Rao',
    category: 'digital_arrest_extortion',
    urgency: 'Immediate',
    title: 'Fake Telecom Regulatory Authority & Mumbai Police Skype arrest threat',
    description: 'Elderly neighbor was held on continuous video call for 3 hours by scammers wearing simulated police uniforms, claiming her Aadhaar was linked to money laundering.',
    districtLocation: 'South Delhi, Delhi NCR',
    coordinates: [28.5355, 77.2410],
    reportedAt: '2026-03-25T14:20:00Z',
    status: 'Action Required',
    corroborationCount: 9,
    assignedTo: 'Cyber Cell Liaison Delhi',
    assignedRole: 'coordinator',
    sanitizedIocs: ['skype-id:cbi_investigation_unit_04', '+91-9128******'],
    timeline: [
      { timestamp: '2026-03-25T14:20:00Z', status: 'Submitted', note: 'Reported after neighbor intervened and broke the call.', actor: 'Dr. Sunita Rao' },
      { timestamp: '2026-03-25T14:35:00Z', status: 'Action Required', note: 'Escalated to local helpline 1930 officer for senior citizen welfare check.', actor: 'Security Desk' }
    ]
  },
  {
    id: 'inc-903',
    userId: 'usr-103',
    authorName: 'Pooja M. (Student)',
    category: 'phishing_wave',
    urgency: 'Medium',
    title: 'Bulk SMS claiming electricity power disconnection tonight unless bill link clicked',
    description: 'SMS claiming power will be cut off at 9:30 PM due to unupdated bill from previous month. Link asks for ₹10 update fee on a credential phishing page.',
    districtLocation: 'Pune, Maharashtra',
    coordinates: [18.5204, 73.8567],
    reportedAt: '2026-03-26T18:00:00Z',
    status: 'Corroborated',
    corroborationCount: 12,
    assignedTo: 'Pune Cyber Cell Student Chapter',
    assignedRole: 'analyst',
    sanitizedIocs: ['hxxps://mahadiscom-billpay[.]live', 'VM-PWRUPD (SMS Header)'],
    timeline: [
      { timestamp: '2026-03-26T18:00:00Z', status: 'Submitted', note: 'Submitted with SMS screenshot.', actor: 'Pooja M.' },
      { timestamp: '2026-03-26T18:45:00Z', status: 'Corroborated', note: 'Corroborated across 12 distinct housing societies.', actor: 'Analyst Chapter' }
    ]
  },
  {
    id: 'inc-904',
    userId: 'usr-104',
    authorName: 'Arjun N. (NGO Director)',
    category: 'sim_swap_telecom',
    urgency: 'High',
    title: 'Targeted SIM swap attempt preceded by missed international calls',
    description: 'Received repeated missed calls from unknown international country codes, followed by an SMS claiming eSIM conversion request was submitted.',
    districtLocation: 'Hyderabad, Telangana',
    coordinates: [17.3850, 78.4867],
    reportedAt: '2026-03-27T08:30:00Z',
    status: 'Resolved',
    corroborationCount: 3,
    assignedTo: 'Telangana Telecom Vigilance',
    assignedRole: 'coordinator',
    sanitizedIocs: ['esim-request-token-spoof', '+91-8890******'],
    timeline: [
      { timestamp: '2026-03-27T08:30:00Z', status: 'Submitted', note: 'Victim contacted telecom store to lock physical SIM.', actor: 'Arjun N.' },
      { timestamp: '2026-03-27T10:15:00Z', status: 'Resolved', note: 'SIM lock confirmed with carrier. Account secured.', actor: 'Arjun N.' }
    ]
  }
];

export const INITIAL_SERVICE_PROVIDERS: SecurityServiceProvider[] = [
  {
    id: 'prov-1',
    name: 'CyberShield MSME Security Clinic',
    type: 'MSME Defense Clinic',
    location: 'Bengaluru / Pan-India Remote',
    verifiedBadge: true,
    specialization: ['Small Clinic HIPAA/DPDP Audits', '3-2-1 Cloud Backup Setup', 'MFA Rollout'],
    contactMethod: 'clinic@cybershield-msme.org'
  },
  {
    id: 'prov-2',
    name: 'Aegis Infosec Certifiers',
    type: 'CERT-In Empanelled Auditor',
    location: 'New Delhi / Gurugram',
    verifiedBadge: true,
    specialization: ['Statutory Security Audits', 'Cloud Penetration Testing', 'Incident Response Playbooks'],
    contactMethod: 'audits@aegisinfosec.in'
  },
  {
    id: 'prov-3',
    name: 'Grassroots Cyber Defense Guild',
    type: 'Community Cyber Volunteer',
    location: 'Pune / Mumbai',
    verifiedBadge: true,
    specialization: ['School Student Data Protection', 'NGO Account Hardening', 'Senior Citizen Safety Sessions'],
    contactMethod: 'guild@grassrootscyber.org'
  },
  {
    id: 'prov-4',
    name: 'Digital Rights & Cyber Legal Aid Cell',
    type: 'Non-Profit Legal Aid',
    location: 'Hyderabad & Chennai',
    verifiedBadge: true,
    specialization: ['Section 66D IT Act Filings', 'Bank Golden Hour Dispute Support', 'Defamation & Deepfake Removal'],
    contactMethod: 'legalaid@cyberrightsindia.org'
  }
];

export const INITIAL_ORGANIZATION: Organization = {
  id: 'org-default-01',
  name: 'Sanjeevani Community Health Clinic',
  type: 'Clinic / Healthcare',
  size: '11-50 staff',
  contactPerson: 'Dr. Anand Verma',
  contactEmail: 'anand.verma@sanjeevaniclinic.org',
  hygieneScore: 68,
  lastAssessmentDate: '2026-03-22T11:00:00Z',
  findingsCount: 4,
  openRemediations: 2
};

export const INITIAL_INDICATORS: ThreatIndicator[] = [
  {
    id: 'ioc-101',
    type: 'url',
    value: 'hxxps://sbi-kyc-quickupdate[.]top/verify',
    confidence: 96,
    firstSeen: '2026-03-12T04:00:00Z',
    lastSeen: '2026-03-26T18:15:00Z',
    occurrences: 17,
    sourceModule: 'scamshield',
    verified: true,
    notes: 'Credential harvester spoofing State Bank of India netbanking interface.'
  },
  {
    id: 'ioc-102',
    type: 'payment_handle',
    value: 'indane-lpg-booking@fakeicici',
    confidence: 89,
    firstSeen: '2026-03-18T09:30:00Z',
    lastSeen: '2026-03-25T11:00:00Z',
    occurrences: 6,
    sourceModule: 'scamshield',
    verified: true,
    notes: 'Used in LPG cylinder refill delivery advance fee scam.'
  },
  {
    id: 'ioc-103',
    type: 'sms_header',
    value: 'VM-PWRUPD',
    confidence: 94,
    firstSeen: '2026-03-20T14:00:00Z',
    lastSeen: '2026-03-26T19:00:00Z',
    occurrences: 23,
    sourceModule: 'communitysignal',
    verified: true,
    notes: 'Unregistered telecom sender spoofing electricity discom disconnection alerts.'
  },
  {
    id: 'ioc-104',
    type: 'phone',
    value: '+91-98711*****',
    confidence: 91,
    firstSeen: '2026-03-15T08:00:00Z',
    lastSeen: '2026-03-25T14:30:00Z',
    occurrences: 11,
    sourceModule: 'identityguard',
    verified: true,
    notes: 'Originating caller for Mumbai Customs / Digital Arrest extortion wave.'
  }
];

export const INITIAL_SCAM_REPORT: ScamReport = {
  id: 'rep-scam-001',
  userId: 'usr-101',
  userName: 'Ananya Sharma',
  timestamp: '2026-03-26T16:45:00Z',
  inputType: 'sms',
  rawSnippet: 'Dear Customer, your electricity connection will be disconnected tonight at 9.30 PM because your previous month bill was not updated. Please immediately contact our power officer at 98711***** or pay ₹10 update charge.',
  indicators: [
    { type: 'phone', value: '+91-98711*****' },
    { type: 'phrase', value: 'electricity connection disconnected tonight' }
  ],
  analysis: {
    riskLevel: 'Critical',
    confidenceScore: 94,
    category: 'Financial Phishing',
    observableEvidence: [
      'Threat of electricity disconnection within hours to induce panic.',
      'Requests contact to an unofficial personal mobile number rather than DISCOM portal.',
      'Small token payment (₹10) request designed to harvest debit card / UPI MPIN.'
    ],
    urgencyManipulation: true,
    paymentManipulation: true,
    impersonationDetected: 'State Power Distribution Utility (DISCOM)',
    rationale: 'Classic utility disconnection phishing campaign targeting residential consumers with false immediate deadlines.',
    uncertaintyNotice: 'Sender ID spoofing suspected. DISCOMs communicate bills via official billing channels, never personal WhatsApp or mobile numbers.',
    recommendedSteps: [
      'Do not call the mobile number or send any payment.',
      'Check your actual bill status on your electricity board official app or portal.',
      'Report the SMS number on DoT Chakshu portal (sancharsaathi.gov.in).',
      'Share this advisory with family members living in the same area.'
    ],
    officialReporting: {
      indiaHelpline: '1930',
      indiaPortal: 'cybercrime.gov.in',
      goldenHourWarning: 'If any amount was transferred, notify your bank fraud desk within 2 hours to freeze recipient beneficiary account.',
      sancharSaathiChakshu: 'Report fraudulent SMS on DoT Chakshu portal.'
    }
  },
  status: 'Sanitized_Shared',
  consentShared: true,
  timeline: [
    { timestamp: '2026-03-26T16:45:00Z', stage: 'Input Analyzed', description: 'Evaluated with ScamShield AI structured threat model.' },
    { timestamp: '2026-03-26T16:46:00Z', stage: 'Sanitization & Redaction', description: 'PII removed; phone indicator normalized.' },
    { timestamp: '2026-03-26T17:00:00Z', stage: 'Shared with CollectiveDefense', description: 'Contributed anonymously to national threat feed.' }
  ]
};

export const INITIAL_IMPERSONATION_CASE: ImpersonationCase = {
  id: 'imp-001',
  userId: 'usr-101',
  createdAt: '2026-03-25T11:20:00Z',
  scenario: 'family_emergency',
  claimedIdentity: 'Cousin Vivek (studying abroad in UK)',
  channel: 'WhatsApp',
  messageContent: 'Bhaiya, urgent help needed. My wallet and passport were stolen at the train station. My phone battery is at 2%. Can you send ₹35,000 to this local UPI right now? Don’t call mom yet, she will panic. I will repay you tomorrow morning.',
  suspicionLevel: 'Critical',
  confidenceScore: 91,
  manipulationTechniques: [
    'Artificial extreme urgency ("phone battery at 2%")',
    'Deliberate isolation / secrecy ("don’t call mom yet")',
    'Unfamiliar recipient UPI handle instead of normal account',
    'Pre-empting normal phone calls by citing low battery / stolen device'
  ],
  observableInconsistencies: [
    'Claiming to be in the UK but requesting Indian domestic UPI transfer',
    'Messaging from a new unknown phone number with cousin’s old profile picture',
    'Refusal to pick up regular voice call'
  ],
  counterEvidence: [
    'Verification directly with cousin’s known international number or university roommate',
    'Confirming recent flight or travel itinerary'
  ],
  verificationChecklist: [
    { id: 'v1', step: 'Call Vivek on his regular trusted phone number or UK mobile.', done: true, notes: 'Called regular number: Vivek answered safely in his dorm!' },
    { id: 'v2', step: 'Ask a shared personal memory question (e.g. name of childhood dog or hometown school teacher).', done: true, notes: 'Scammer could not answer and went offline.' },
    { id: 'v3', step: 'Verify through immediate family member before transferring any funds.', done: true, notes: 'Confirmed with aunt that no emergency occurred.' },
    { id: 'v4', step: 'Report impersonating WhatsApp profile directly in app.', done: true, notes: 'Reported and blocked.' }
  ],
  evidencePreserved: {
    screenshotsLogged: true,
    callTimestampsRecorded: true,
    transactionReceiptsKept: false,
    headersSaved: true
  },
  deepfakeNotice: 'AI impersonation analysis is advisory. Never rely on voice messages or short video clips without out-of-band verification.',
  status: 'Verified Impersonator'
};

export const INITIAL_AUDIT_LOGS: AuditEvent[] = [
  {
    id: 'aud-001',
    timestamp: '2026-03-27T08:00:00Z',
    actor: 'System Core',
    actorRole: 'admin',
    action: 'NORMALIZED_INDICATOR',
    targetType: 'ThreatIndicator',
    targetId: 'ioc-101',
    details: 'Sanitized indicator hxxps://sbi-kyc-quickupdate[.]top/verify cross-linked across ScamShield and CollectiveDefense.'
  },
  {
    id: 'aud-002',
    timestamp: '2026-03-26T17:00:00Z',
    actor: 'Ananya Sharma',
    actorRole: 'citizen',
    action: 'CONSENT_SHARE_REPORT',
    targetType: 'ScamReport',
    targetId: 'rep-scam-001',
    details: 'User consented to anonymized threat intelligence sharing with CollectiveDefense.'
  },
  {
    id: 'aud-003',
    timestamp: '2026-03-24T11:40:00Z',
    actor: 'Vikram Joshi',
    actorRole: 'coordinator',
    action: 'STATUS_CORROBORATED',
    targetType: 'CommunityIncident',
    targetId: 'inc-901',
    details: 'Verified duplicate QR sticker reports in Indiranagar commercial area.'
  }
];
