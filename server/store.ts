/**
 * ONEWORLD Server-Side Persistence & Audit Store
 * Manages verified threat indicators, incident state transitions,
 * explainable correlation history, and operational telemetry.
 */

import { defangUrl, sanitizePii } from './sanitizer';

export interface StoredIndicator {
  id: string;
  type: 'url' | 'phone' | 'email' | 'payment_handle' | 'sms_header' | 'phrase' | 'hash';
  value: string;
  confidence: number;
  firstSeen: string;
  lastSeen: string;
  occurrences: number;
  sourceModule: string;
  verified: boolean;
  notes?: string;
}

export interface StoredAuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  action: string;
  targetType: string;
  targetId: string;
  details: string;
  correlationId?: string;
  ipAddress?: string;
}

export interface AnalystReviewDecision {
  correlationId: string;
  decision: 'confirmed_threat' | 'false_positive' | 'needs_evidence';
  analystName: string;
  analystRole: string;
  reason: string;
  timestamp: string;
}

class ServerIntelligenceStore {
  private indicators: Map<string, StoredIndicator> = new Map();
  private auditLogs: StoredAuditEvent[] = [];
  private analystReviews: Map<string, AnalystReviewDecision> = new Map();

  // Operational telemetry
  private startTime = Date.now();
  private totalRequests = 0;
  private totalErrors = 0;
  private correlationExecutions = 0;

  constructor() {
    this.seedBaselineIntelligence();
  }

  private seedBaselineIntelligence() {
    const baselineIocs: StoredIndicator[] = [
      {
        id: 'ioc-s101',
        type: 'url',
        value: 'hxxps://sbi-kyc-quickupdate[.]top/verify',
        confidence: 96,
        firstSeen: '2026-03-12T04:00:00Z',
        lastSeen: new Date().toISOString(),
        occurrences: 18,
        sourceModule: 'scamshield',
        verified: true,
        notes: 'Credential harvester spoofing State Bank of India netbanking.'
      },
      {
        id: 'ioc-s102',
        type: 'payment_handle',
        value: 'indane-lpg-booking[@]fakeicici',
        confidence: 89,
        firstSeen: '2026-03-18T09:30:00Z',
        lastSeen: new Date().toISOString(),
        occurrences: 7,
        sourceModule: 'scamshield',
        verified: true,
        notes: 'Advance fee gas booking fraud handle.'
      },
      {
        id: 'ioc-s103',
        type: 'sms_header',
        value: 'VM-PWRUPD',
        confidence: 94,
        firstSeen: '2026-03-20T14:00:00Z',
        lastSeen: new Date().toISOString(),
        occurrences: 24,
        sourceModule: 'communitysignal',
        verified: true,
        notes: 'Unregistered SMS header spoofing electricity disconnection.'
      }
    ];

    for (const ioc of baselineIocs) {
      this.indicators.set(ioc.value.toLowerCase(), ioc);
    }

    this.logEvent({
      actor: 'System Bootstrapper',
      actorRole: 'system',
      action: 'SYSTEM_STORE_INIT',
      targetType: 'ServerIntelligenceStore',
      targetId: 'root',
      details: 'Initialized baseline sanitized indicators and immutable audit ledger.'
    });
  }

  public getIndicators(): StoredIndicator[] {
    return Array.from(this.indicators.values());
  }

  public registerIndicator(ioc: Omit<StoredIndicator, 'id' | 'firstSeen' | 'lastSeen' | 'occurrences'>): StoredIndicator {
    const key = ioc.value.toLowerCase();
    const existing = this.indicators.get(key);
    const now = new Date().toISOString();

    if (existing) {
      existing.occurrences += 1;
      existing.lastSeen = now;
      existing.confidence = Math.max(existing.confidence, ioc.confidence);
      return existing;
    }

    const newIoc: StoredIndicator = {
      ...ioc,
      id: `ioc-srv-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      firstSeen: now,
      lastSeen: now,
      occurrences: 1
    };

    this.indicators.set(key, newIoc);
    return newIoc;
  }

  public recordAnalystReview(review: AnalystReviewDecision): AnalystReviewDecision {
    this.analystReviews.set(review.correlationId, review);
    this.logEvent({
      actor: review.analystName,
      actorRole: review.analystRole,
      action: 'ANALYST_REVIEW_DECISION',
      targetType: 'ThreatCorrelation',
      targetId: review.correlationId,
      details: `Analyst determined outcome: ${review.decision}. Reason: ${review.reason}`
    });
    return review;
  }

  public getAnalystReviews(): AnalystReviewDecision[] {
    return Array.from(this.analystReviews.values());
  }

  public logEvent(event: Omit<StoredAuditEvent, 'id' | 'timestamp'>): StoredAuditEvent {
    const record: StoredAuditEvent = {
      ...event,
      id: `aud-srv-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString()
    };
    this.auditLogs.unshift(record);

    if (this.auditLogs.length > 2000) {
      this.auditLogs = this.auditLogs.slice(0, 2000);
    }

    return record;
  }

  public getAuditLogs(limit = 100): StoredAuditEvent[] {
    return this.auditLogs.slice(0, limit);
  }

  // Telemetry methods
  public recordRequest(): void {
    this.totalRequests++;
  }

  public recordError(): void {
    this.totalErrors++;
  }

  public recordCorrelation(): void {
    this.correlationExecutions++;
  }

  public getTelemetry() {
    const uptimeSeconds = Math.floor((Date.now() - this.startTime) / 1000);
    const errorRate = this.totalRequests > 0 ? (this.totalErrors / this.totalRequests) * 100 : 0;

    return {
      uptimeSeconds,
      totalRequests: this.totalRequests,
      totalErrors: this.totalErrors,
      errorRate: `${errorRate.toFixed(2)}%`,
      correlationExecutions: this.correlationExecutions,
      indicatorsStored: this.indicators.size,
      auditEventsStored: this.auditLogs.length,
      memoryUsage: process.memoryUsage()
    };
  }

  public isReady(): boolean {
    return this.indicators.size > 0;
  }
}

export const serverStore = new ServerIntelligenceStore();
