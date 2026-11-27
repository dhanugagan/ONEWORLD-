import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { app } from '../server';
import http from 'http';

describe('Server API Endpoints Integration', () => {
  let server: http.Server;
  let baseUrl: string;

  beforeAll(async () => {
    // Start an ephemeral test server on port 0
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const addr = server.address() as any;
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => {
      server.close(() => resolve());
    });
  });

  it('GET /api/health returns 200 and security headers', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    expect(res.status).toBe(200);
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res.headers.get('x-frame-options')).toBe('SAMEORIGIN');

    const json = await res.json();
    expect(json.status).toBe('online');
    expect(json.security?.piiRedaction).toBe('enforced');
    expect(json.security?.rateLimiter).toBe('active');
  });

  it('POST /api/auth/session provisions valid signed token', async () => {
    const res = await fetch(`${baseUrl}/api/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'usr-integration-1',
        name: 'Aditi Tester',
        role: 'coordinator'
      })
    });

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.token).toMatch(/^ow_/);
    expect(json.role).toBe('coordinator');
  });

  it('GET /api/admin/audit-logs enforces 401 unauthenticated and 403 forbidden', async () => {
    // Unauthenticated request
    const unauthRes = await fetch(`${baseUrl}/api/admin/audit-logs`);
    expect(unauthRes.status).toBe(401);

    // Citizen token (forbidden)
    const citSessionRes = await fetch(`${baseUrl}/api/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'usr-cit', name: 'Citizen', role: 'citizen' })
    });
    const citToken = (await citSessionRes.json()).token;

    const citRes = await fetch(`${baseUrl}/api/admin/audit-logs`, {
      headers: { 'Authorization': `Bearer ${citToken}` }
    });
    expect(citRes.status).toBe(403);

    // Admin token (authorized)
    const admSessionRes = await fetch(`${baseUrl}/api/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'usr-adm', name: 'Admin', role: 'admin' })
    });
    const admToken = (await admSessionRes.json()).token;

    const admRes = await fetch(`${baseUrl}/api/admin/audit-logs`, {
      headers: { 'Authorization': `Bearer ${admToken}` }
    });
    expect(admRes.status).toBe(200);
    const admJson = await admRes.json();
    expect(Array.isArray(admJson.logs)).toBe(true);
  });

  it('POST /api/ai/analyze-scam rejects empty and oversized inputs', async () => {
    // Empty input
    const emptyRes = await fetch(`${baseUrl}/api/ai/analyze-scam`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: '' })
    });
    expect(emptyRes.status).toBe(400);

    // Oversized input (> 8000 chars)
    const hugeText = 'a'.repeat(8500);
    const hugeRes = await fetch(`${baseUrl}/api/ai/analyze-scam`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: hugeText })
    });
    expect(hugeRes.status).toBe(400);
    const hugeJson = await hugeRes.json();
    expect(hugeJson.error).toBe('Payload Too Large');
  });

  it('POST /api/ai/sanitize-indicator defangs URLs and masks PII', async () => {
    const res = await fetch(`${baseUrl}/api/ai/sanitize-indicator`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rawValue: 'http://malicious-phish.in/login?mobile=9871192841',
        type: 'url'
      })
    });

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.sanitizedValue).toContain('hxxp://');
    expect(json.sanitizedValue).toContain('[.]');
    expect(json.safeForSharing).toBe(true);
  });

  it('POST /api/correlations/query runs explainable cross-module query with non-proof disclaimer', async () => {
    const res = await fetch(`${baseUrl}/api/correlations/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'url',
        value: 'http://sbi-kyc-quickupdate.top/login',
        sourceModule: 'scamshield'
      })
    });

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.disclaimer).toContain('NOT proof of malicious guilt');
    expect(Array.isArray(json.correlations)).toBe(true);
    expect(json.correlations.length).toBeGreaterThanOrEqual(1);
    expect(json.correlations[0].matchedFeature).toBeDefined();
    expect(json.correlations[0].contributingSignals.length).toBeGreaterThan(0);
  });

  it('POST /api/correlations/review enforces role-based access for analyst decisions', async () => {
    // Unauth check
    const unauthRes = await fetch(`${baseUrl}/api/correlations/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correlationId: 'corr-1', decision: 'confirmed_threat' })
    });
    expect(unauthRes.status).toBe(401);

    // Citizen check (forbidden)
    const citSess = await fetch(`${baseUrl}/api/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'usr-c2', name: 'Citizen', role: 'citizen' })
    });
    const citToken = (await citSess.json()).token;

    const citRes = await fetch(`${baseUrl}/api/correlations/review`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${citToken}`
      },
      body: JSON.stringify({ correlationId: 'corr-1', decision: 'confirmed_threat' })
    });
    expect(citRes.status).toBe(403);

    // Analyst check (authorized)
    const anaSess = await fetch(`${baseUrl}/api/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'usr-a1', name: 'Lead Analyst', role: 'analyst' })
    });
    const anaToken = (await anaSess.json()).token;

    const anaRes = await fetch(`${baseUrl}/api/correlations/review`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${anaToken}`
      },
      body: JSON.stringify({ 
        correlationId: 'corr-1', 
        decision: 'confirmed_threat',
        reason: 'Sighted across multiple independent reports with matching domain spoofing pattern.'
      })
    });
    expect(anaRes.status).toBe(200);
    const anaJson = await anaRes.json();
    expect(anaJson.success).toBe(true);
    expect(anaJson.review.decision).toBe('confirmed_threat');
  });

  it('GET /api/stix/bundle exports valid OASIS STIX 2.1 JSON bundle', async () => {
    const res = await fetch(`${baseUrl}/api/stix/bundle`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('application/json');

    const bundle = await res.json();
    expect(bundle.type).toBe('bundle');
    expect(bundle.spec_version).toBe('2.1');
    expect(Array.isArray(bundle.objects)).toBe(true);
    expect(bundle.objects.length).toBeGreaterThan(0);
  });

  it('GET /api/defense/playbooks and /api/defense/mitre-mappings return structured defensive intelligence', async () => {
    const playbooksRes = await fetch(`${baseUrl}/api/defense/playbooks`);
    expect(playbooksRes.status).toBe(200);
    const playbooksJson = await playbooksRes.json();
    expect(playbooksJson.count).toBeGreaterThanOrEqual(3);

    const mitreRes = await fetch(`${baseUrl}/api/defense/mitre-mappings`);
    expect(mitreRes.status).toBe(200);
    const mitreJson = await mitreRes.json();
    expect(mitreJson.count).toBeGreaterThanOrEqual(3);
  });

  it('Operational Role endpoints: Citizen, SME Org, Analyst, Coordinator, and Admin respond accurately', async () => {
    // 1. Citizen Triage
    const citTriageRes = await fetch(`${baseUrl}/api/citizen/triage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: 'Check http://fake-lottery.org/win and phone +91 9876543210'
      })
    });
    expect(citTriageRes.status).toBe(200);
    const citTriageJson = await citTriageRes.json();
    expect(citTriageJson.role).toBe('Citizen / Individual');
    expect(citTriageJson.piiMasked).toBe(true);

    // 2. Citizen Report
    const citReportRes = await fetch(`${baseUrl}/api/citizen/report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Scam call received', consentToShare: true })
    });
    expect(citReportRes.status).toBe(201);
    const citReportJson = await citReportRes.json();
    expect(citReportJson.reportId).toBeDefined();

    // 3. SME Org Compliance
    const orgRes = await fetch(`${baseUrl}/api/org/compliance`);
    expect(orgRes.status).toBe(200);
    const orgJson = await orgRes.json();
    expect(orgJson.role).toBe('Small Org Administrator');
    expect(Array.isArray(orgJson.checklist)).toBe(true);

    // 4. Analyst Correlate
    const anaRes = await fetch(`${baseUrl}/api/analyst/correlate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        indicator: { type: 'url', value: 'hxxps://sbi-ekyc-kyc-update[.]live/verify' }
      })
    });
    expect(anaRes.status).toBe(200);
    const anaJson = await anaRes.json();
    expect(anaJson.role).toBe('Threat Intelligence Analyst');
    expect(anaJson.correlationStrength).toBeGreaterThan(0);

    // 5. Coordinator Triage
    const coordRes = await fetch(`${baseUrl}/api/coordinator/triage`);
    expect(coordRes.status).toBe(200);
    const coordJson = await coordRes.json();
    expect(coordJson.role).toBe('Incident Coordinator');
    expect(Array.isArray(coordJson.incidents)).toBe(true);

    // 6. Admin Audit
    const adminRes = await fetch(`${baseUrl}/api/admin/audit`);
    expect(adminRes.status).toBe(200);
    const adminJson = await adminRes.json();
    expect(adminJson.role).toBe('System Administrator');
    expect(adminJson.chainIntegrity?.valid).toBe(true);
  });
});

