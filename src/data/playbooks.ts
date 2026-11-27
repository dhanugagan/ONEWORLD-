import { DefensivePlaybook, MitreMapping } from '../types';

export const VERIFIED_MITRE_MAPPINGS: MitreMapping[] = [
  {
    techniqueId: 'T1566.002',
    techniqueName: 'Phishing: Spearphishing Link',
    tactic: 'Initial Access (TA0001)',
    evidenceLevel: 'Observed Behavior',
    observedEvidenceDescription: 'Victim receives SMS or email with direct hyperlinks directing to fake netbanking login portals (e.g. sbi-kyc-quickupdate[.]top).',
    officialReference: 'MITRE ATT&CK Enterprise Matrix v15',
    url: 'https://attack.mitre.org/techniques/T1566/002/'
  },
  {
    techniqueId: 'T1656',
    techniqueName: 'Impersonation',
    tactic: 'Initial Access / Defense Evasion (TA0005)',
    evidenceLevel: 'Observed Behavior',
    observedEvidenceDescription: 'Threat actors assume identities of CBI/ED law enforcement officers or courier staff via video/voice calls to threaten victims with arrest.',
    officialReference: 'MITRE ATT&CK Enterprise Matrix v15',
    url: 'https://attack.mitre.org/techniques/T1656/'
  },
  {
    techniqueId: 'T1204.001',
    techniqueName: 'User Execution: Malicious Link',
    tactic: 'Execution (TA0002)',
    evidenceLevel: 'Observed Behavior',
    observedEvidenceDescription: 'User clicks on deceptive utility bill payment link under false threat of power disconnection within 2 hours.',
    officialReference: 'MITRE ATT&CK Enterprise Matrix v15',
    url: 'https://attack.mitre.org/techniques/T1204/001/'
  },
  {
    techniqueId: 'T1133',
    techniqueName: 'External Remote Services (RDP)',
    tactic: 'Persistence / Initial Access (TA0001)',
    evidenceLevel: 'Observed Behavior',
    observedEvidenceDescription: 'Exposed port 3389 without MFA utilized to deploy LockBit ransomware binaries onto diagnostic clinic servers.',
    officialReference: 'MITRE ATT&CK Enterprise Matrix v15',
    url: 'https://attack.mitre.org/techniques/T1133/'
  },
  {
    techniqueId: 'T1598.003',
    techniqueName: 'Phishing for Information: Spearphishing Service',
    tactic: 'Reconnaissance (TA0043)',
    evidenceLevel: 'Suspected Behavior',
    observedEvidenceDescription: 'Advance-fee Telegram task channels harvesting bank accounts and mobile contacts under guise of part-time employment reviews.',
    officialReference: 'MITRE ATT&CK Enterprise Matrix v15',
    url: 'https://attack.mitre.org/techniques/T1598/003/'
  }
];

export const COMPREHENSIVE_DEFENSIVE_PLAYBOOKS: DefensivePlaybook[] = [
  {
    id: 'pb-01',
    topic: 'qr_tampering',
    title: 'Retail Counter QR Code Payment Tampering Response',
    targetAudience: ['Small Retailers', 'Pharmacies', 'Kirana Stores', 'Cafes'],
    severity: 'High',
    observableWarningSigns: [
      'Customer reports money deducted from their account but merchant soundbox did not announce payment.',
      'Physical inspection reveals raised plastic sticker or paper overlay pasted on official QR stand.',
      'UPI VPA name in merchant transaction log differs from the shop’s registered business VPA.'
    ],
    immediateSafeActions: [
      'Immediately remove the physical QR stand from customer view.',
      'Physically peel off and safely retain any counterfeit adhesive sticker as evidence.',
      'Instruct cashiers to rely exclusively on instant soundbox audio announcements before handing over goods.'
    ],
    containmentSteps: [
      'Verify the printed UPI ID on the metal plate matches the store’s bank merchant agreement.',
      'Check all adjacent billing counters for similar sticker tampering.',
      'Laminate or install acrylic protective anti-tamper glass over official QR stands.'
    ],
    evidencePreservation: [
      'Photograph the counterfeit sticker before removing it, clearly showing overlay alignment.',
      'Record customer transaction reference number (UTR/RRN), timestamp, and recipient VPA name.',
      'Export store CCTV footage covering the billing counter for the preceding 24 hours.'
    ],
    accountRecovery: [
      'Notify your merchant acquiring bank/aggregator (Paytm, PhonePe, BharatPe, Google Pay for Business).',
      'Request instant reassignment of merchant soundbox and replacement QR kit.'
    ],
    officialReporting: {
      portal: 'cybercrime.gov.in',
      helpline: '1930 (National Cyber Crime Helpline)',
      guidelines: 'File under "Financial Fraud - UPI/Merchant Tampering". Provide UTR and recipient VPA.'
    },
    escalationCriteria: [
      'Loss exceeds ₹10,000 across multiple customer transactions.',
      'Physical intimidation by unidentified individuals loitering near billing counter.'
    ],
    limitations: 'Merchant banks cannot reverse funds once settled to an external account without police formal freeze notices.',
    lastReviewedAt: '2026-03-27T10:00:00Z',
    reviewedBy: 'Aegis Infosec Certifiers (CERT-In Empanelled)'
  },
  {
    id: 'pb-02',
    topic: 'digital_arrest',
    title: 'Digital Arrest & Law Enforcement Impersonation Containment',
    targetAudience: ['Senior Citizens', 'Educators', 'Independent Professionals', 'Homemakers'],
    severity: 'Critical',
    observableWarningSigns: [
      'Caller claims to be from Mumbai/Delhi Police, CBI, ED, or TRAI regarding an intercepted parcel or Aadhaar misuse.',
      'Caller insists on maintaining continuous video call (Skype/WhatsApp) and prohibits speaking to family members.',
      'Demands transferring money to a "court verification escrow account" or "RBI clearance account".'
    ],
    immediateSafeActions: [
      'Immediately disconnect the call. Do not argue or request clarification.',
      'Law enforcement officers in India NEVER conduct arrests or legal trials over Skype or WhatsApp video.',
      'Do not transfer any money under any label ("verification bond", "security deposit", "court fee").'
    ],
    containmentSteps: [
      'Block the caller ID and Skype username on your device.',
      'Inform an immediate trusted family member, neighbor, or colleague.',
      'If the caller threatens that local police will arrive at your home, physically visit your local police station yourself.'
    ],
    evidencePreservation: [
      'Take screenshots of caller profile picture, display name, and Skype session ID.',
      'Save incoming call timestamps and any fake warrants (PDFs with forged seals) sent on chat.',
      'Do not delete the chat thread until screenshots are saved.'
    ],
    accountRecovery: [
      'If any funds were transferred, invoke Golden Hour protocol: notify your bank fraud desk within 2 hours.',
      'Request immediate beneficiary account freeze.'
    ],
    officialReporting: {
      portal: 'cybercrime.gov.in & sancharsaathi.gov.in (Chakshu)',
      helpline: '1930 (Cyber Fraud Helpline) & 112 (Police Helpline)',
      guidelines: 'Report under "Digital Arrest / Extortion". Submit Skype ID and phone numbers.'
    },
    escalationCriteria: [
      'Caller makes persistent threatening phone calls to family members.',
      'Any financial transfer has already occurred.'
    ],
    limitations: 'Phone numbers displayed on caller ID are often spoofed via VoIP relays.',
    lastReviewedAt: '2026-03-25T14:00:00Z',
    reviewedBy: 'Digital Rights & Cyber Legal Aid Cell'
  },
  {
    id: 'pb-03',
    topic: 'clinic_ransomware',
    title: 'Small Healthcare Clinic & Diagnostic Lab Ransomware Containment',
    targetAudience: ['Clinics', 'Diagnostic Labs', 'Small Nursing Homes', 'Dental Centers'],
    severity: 'Critical',
    observableWarningSigns: [
      'Files on pathology or billing server display unfamiliar extensions (.locked, .lockbit).',
      'Ransom note text file appears on desktops demanding cryptocurrency payment.',
      'Electronic Health Record (EHR) database fails to connect or load patient records.'
    ],
    immediateSafeActions: [
      'Disconnect Ethernet network cables and turn off Wi-Fi on all computers immediately.',
      'Do NOT restart the infected server (rebooting can wipe volatile RAM forensics and trigger data destruction).',
      'Prohibit staff from inserting USB drives into any workstation.'
    ],
    containmentSteps: [
      'Isolate the router: disconnect internet gateway to block active command & control communications.',
      'Identify and isolate backup repositories: verify air-gapped external drive is not plugged in.',
      'Switch clinic operations to manual paper billing and recordkeeping temporarily.'
    ],
    evidencePreservation: [
      'Photograph the ransom screen and save a copy of the ransom note text file.',
      'Record the exact timestamp when file access failed.',
      'Preserve system event logs without rebooting.'
    ],
    accountRecovery: [
      'Retrieve offline 3-2-1 backup drive (verify backup integrity on an isolated non-networked clean PC).',
      'Format affected servers completely before restoring data.',
      'Change all administrative and domain passwords.'
    ],
    officialReporting: {
      portal: 'cert-in.org.in & cybercrime.gov.in',
      helpline: '1800-11-4949 (CERT-In Incident Response)',
      guidelines: 'Mandatory reporting under CERT-In Cybersecurity Directions for healthcare entities within 6 hours.'
    },
    escalationCriteria: [
      'Patient life-critical diagnostic equipment (ICU/monitors) affected.',
      'Data exfiltration of patient medical histories threatened.'
    ],
    limitations: 'Paying ransoms does not guarantee decryption and funds transnational criminal networks.',
    lastReviewedAt: '2026-03-20T16:00:00Z',
    reviewedBy: 'CyberShield MSME Security Clinic'
  },
  {
    id: 'pb-04',
    topic: 'credential_phishing',
    title: 'Banking & Electricity Phishing Credential Theft Containment',
    targetAudience: ['Citizens', 'Students', 'Small Business Owners'],
    severity: 'High',
    observableWarningSigns: [
      'SMS claiming electricity power cutoff tonight or bank account block within 12 hours.',
      'User clicked link and entered Netbanking User ID, Password, or UPI MPIN on an unverified site.'
    ],
    immediateSafeActions: [
      'Immediately open official banking app or portal and change login password.',
      'Change UPI MPIN on Google Pay, PhonePe, or Paytm immediately.',
      'Check transaction history for any unauthorized beneficiary registrations.'
    ],
    containmentSteps: [
      'Disable Netbanking transactions temporarily via bank mobile app (Debit Card / Netbanking toggle).',
      'Review SMS inbox for any unauthorized OTP deliveries.',
      'Clear browser cache, cookies, and saved passwords on the device.'
    ],
    evidencePreservation: [
      'Take screenshot of SMS showing sender alphanumeric header (e.g. VM-PWRUPD).',
      'Copy the exact link URL (do not click again).'
    ],
    accountRecovery: [
      'Call bank customer care to confirm Netbanking freeze.',
      'Reset credentials using official bank branch or ATM PIN verification.'
    ],
    officialReporting: {
      portal: 'sancharsaathi.gov.in (Chakshu) & cybercrime.gov.in',
      helpline: '1930',
      guidelines: 'Report SMS header and fake URL for immediate telecom blocking.'
    },
    escalationCriteria: [
      'Unauthorized debit alert received on SMS.',
      'SIM network signal suddenly disappears (SIM swap indicator).'
    ],
    limitations: 'Telecom header blocking takes 12-24 hours; user credential resets must be executed immediately.',
    lastReviewedAt: '2026-03-26T18:00:00Z',
    reviewedBy: 'Grassroots Cyber Defense Guild'
  },
  {
    id: 'pb-05',
    topic: 'org_account_compromise',
    title: 'Small Organization Email / Cloud Workspace Account Compromise',
    targetAudience: ['Schools', 'Clinics', 'Startups', 'NGOs'],
    severity: 'High',
    observableWarningSigns: [
      'Staff member reports missing emails or unexpected forwarding rules configured.',
      'External vendors report receiving invoices with altered bank account or UPI details.',
      'Administrator observes unfamiliar IP logins from overseas locations in admin console.'
    ],
    immediateSafeActions: [
      'Terminate all active sessions for the compromised account via Google Workspace or Microsoft 365 admin.',
      'Immediately reset the user password and enforce hardware or authenticator app MFA.',
      'Inspect and delete any hidden email forwarding or mailbox rules.'
    ],
    containmentSteps: [
      'Audit OAuth third-party app permissions: revoke any untrusted apps connected to the workspace.',
      'Check recently modified files in shared Google Drive / OneDrive for data exfiltration signs.',
      'Notify finance team to freeze any pending outbound payments pending verbal verification.'
    ],
    evidencePreservation: [
      'Export audit logs showing IP address, timestamp, and user-agent of unauthorized login sessions.',
      'Preserve the altered invoice or forwarding rule configuration.'
    ],
    accountRecovery: [
      'Restore affected user mailbox permissions.',
      'Send formal notification to vendors confirming official corporate banking details.'
    ],
    officialReporting: {
      portal: 'cert-in.org.in',
      helpline: '1800-11-4949',
      guidelines: 'File Business Email Compromise report with IP logs.'
    },
    escalationCriteria: [
      'Vendor already transferred payment to scammer account.',
      'Global administrator account credentials compromised.'
    ],
    limitations: 'Cloud mailbox logs must be preserved before session revocation overwrites volatile telemetry.',
    lastReviewedAt: '2026-03-22T11:00:00Z',
    reviewedBy: 'CyberCare MSME Clinic'
  },
  {
    id: 'pb-06',
    topic: 'suspicious_payment',
    title: 'Deceptive Advance-Fee & UPI Payment Request Reversal Protocol',
    targetAudience: ['Job Seekers', 'College Students', 'Local Merchants'],
    severity: 'High',
    observableWarningSigns: [
      'Requested to pay "processing fee", "courier insurance", or "prepaid task deposit" to unlock earnings.',
      'Received a "Collect Request" on UPI app disguised as a refund or prize disbursement.'
    ],
    immediateSafeActions: [
      'DECLINE any incoming UPI collect request immediately. Entering UPI MPIN ALWAYS deducts money, never receives money.',
      'Cease all communication on Telegram or WhatsApp.',
      'Do not pay any secondary "penalty fee" to recover lost funds.'
    ],
    containmentSteps: [
      'Block the UPI VPA handle on your payment app.',
      'Report the profile inside Google Pay / PhonePe / Paytm.',
      'Check if automatic recurring mandates were created under your UPI account.'
    ],
    evidencePreservation: [
      'Save full chat transcript including Telegram usernames.',
      'Download bank account statement showing debit UTR numbers.'
    ],
    accountRecovery: [
      'If debit occurred within 2 hours: Call 1930 immediately to trigger National Cyber Fraud Halt protocol.'
    ],
    officialReporting: {
      portal: 'cybercrime.gov.in',
      helpline: '1930',
      guidelines: 'Provide 12-digit UTR reference number for each transaction.'
    },
    escalationCriteria: [
      'Accumulated loss exceeds ₹50,000 across multiple deposits.',
      'Threat of blackmail or publication of personal photographs.'
    ],
    limitations: 'Funds transferred via UPI to mule accounts are often withdrawn at ATMs within 30 minutes.',
    lastReviewedAt: '2026-03-24T09:00:00Z',
    reviewedBy: 'ONEWORLD Incident Response Liaison'
  }
];
