/**
 * ONEWORLD STIX 2.1 Interoperability & Validation Engine
 * Generates and validates OASIS STIX 2.1 compliant Threat Intelligence Bundles.
 */

import crypto from 'crypto';
import { ThreatAdvisory, ThreatIndicator, Stix21Bundle } from '../src/types';

/**
 * Generates a deterministic or random UUIDv4 for STIX object IDs
 */
export function generateStixId(type: string, seed?: string): string {
  if (seed) {
    const hash = crypto.createHash('sha256').update(seed).digest('hex');
    const uuid = `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
    return `${type}--${uuid}`;
  }
  return `${type}--${crypto.randomUUID()}`;
}

/**
 * Translates an indicator type & value into a valid STIX 2.1 comparison pattern
 */
export function buildStixPattern(type: string, value: string): string {
  // Clean defanging characters for formal pattern value
  const cleanVal = value.replace(/hxxps?:\/\//i, 'https://').replace(/\[\.\]/g, '.').replace(/\[@\]/g, '@');

  switch (type) {
    case 'url':
      return `[url:value = '${cleanVal}']`;
    case 'phone':
      return `[telephone:value = '${cleanVal}']`;
    case 'email':
      return `[email-addr:value = '${cleanVal}']`;
    case 'sms_header':
      return `[sms-message:sender_phone_number = '${cleanVal}']`;
    case 'payment_handle':
      return `[user-account:account_login = '${cleanVal}']`;
    case 'ip':
      return `[ipv4-addr:value = '${cleanVal}']`;
    case 'hash':
      return `[file:hashes.'SHA-256' = '${cleanVal}']`;
    default:
      return `[x-custom-indicator:value = '${cleanVal}']`;
  }
}

/**
 * Generates a full STIX 2.1 Bundle containing Indicators, Attack Patterns, and Relationships
 */
export function generateStix21Bundle(
  advisories: ThreatAdvisory[], 
  indicators: ThreatIndicator[]
): Stix21Bundle {
  const objects: any[] = [];
  const identityId = generateStixId('identity', 'oneworld-core-threat-exchange');

  // 1. Identity SDO (The Organization / Publisher)
  objects.push({
    type: 'identity',
    spec_version: '2.1',
    id: identityId,
    created: '2026-01-01T00:00:00.000Z',
    modified: '2026-03-27T00:00:00.000Z',
    name: 'ONEWORLD Cyber & Community Defense Network',
    identity_class: 'organization',
    sectors: ['non-profit', 'healthcare', 'education', 'commercial'],
    contact_information: 'threat-intel@oneworld.network'
  });

  const attackPatternMap = new Map<string, string>();

  // 2. Attack-Pattern SDOs for MITRE ATT&CK techniques
  for (const adv of advisories) {
    const apId = generateStixId('attack-pattern', adv.mitreTechnique);
    attackPatternMap.set(adv.id, apId);

    objects.push({
      type: 'attack-pattern',
      spec_version: '2.1',
      id: apId,
      created: adv.publishedAt,
      modified: adv.publishedAt,
      name: adv.title,
      description: adv.category,
      external_references: [
        {
          source_name: 'mitre-attack',
          external_id: adv.mitreTechnique.split(' ')[0]
        }
      ]
    });
  }

  // 3. Indicator SDOs & Relationships
  for (const ioc of indicators) {
    const indicatorId = generateStixId('indicator', `${ioc.type}-${ioc.value}`);
    const nowIso = new Date().toISOString();

    objects.push({
      type: 'indicator',
      spec_version: '2.1',
      id: indicatorId,
      created: ioc.firstSeen || nowIso,
      modified: ioc.lastSeen || nowIso,
      name: `${ioc.type.toUpperCase()} Indicator: ${ioc.value}`,
      description: ioc.notes || 'ONEWORLD Sanitized Community Threat Indicator',
      indicator_types: ['malicious-activity'],
      pattern: buildStixPattern(ioc.type, ioc.value),
      pattern_type: 'stix',
      pattern_version: '2.1',
      valid_from: ioc.firstSeen || nowIso,
      confidence: ioc.confidence,
      labels: ['community-defense', ioc.sourceModule],
      created_by_ref: identityId
    });

    // Link indicator to attack patterns if source advisory exists
    for (const adv of advisories) {
      if (adv.sanitizedIndicators.includes(ioc.value) && attackPatternMap.has(adv.id)) {
        const relId = generateStixId('relationship', `${indicatorId}-${attackPatternMap.get(adv.id)}`);
        objects.push({
          type: 'relationship',
          spec_version: '2.1',
          id: relId,
          created: nowIso,
          modified: nowIso,
          relationship_type: 'indicates',
          source_ref: indicatorId,
          target_ref: attackPatternMap.get(adv.id)
        });
      }
    }
  }

  return {
    type: 'bundle',
    id: generateStixId('bundle'),
    spec_version: '2.1',
    objects
  };
}

/**
 * Validates whether a given object satisfies the STIX 2.1 Specification
 */
export function validateStix21Bundle(bundle: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!bundle || typeof bundle !== 'object') {
    return { valid: false, errors: ['Bundle must be an object'] };
  }

  if (bundle.type !== 'bundle') {
    errors.push('Bundle type must be "bundle"');
  }

  if (bundle.spec_version !== '2.1') {
    errors.push('spec_version must be "2.1"');
  }

  if (!bundle.id || !bundle.id.startsWith('bundle--')) {
    errors.push('Bundle ID must be in format "bundle--<uuid>"');
  }

  if (!Array.isArray(bundle.objects)) {
    errors.push('Bundle objects must be an array');
  } else {
    for (let i = 0; i < bundle.objects.length; i++) {
      const obj = bundle.objects[i];
      if (!obj.type) {
        errors.push(`Object at index ${i} is missing "type"`);
      }
      if (!obj.id || !obj.id.startsWith(`${obj.type}--`)) {
        errors.push(`Object at index ${i} has invalid STIX ID "${obj.id}" for type "${obj.type}"`);
      }
      if (obj.type === 'indicator') {
        if (!obj.pattern) errors.push(`Indicator "${obj.id}" missing "pattern"`);
        if (!obj.pattern_type) errors.push(`Indicator "${obj.id}" missing "pattern_type"`);
        if (!obj.valid_from) errors.push(`Indicator "${obj.id}" missing "valid_from"`);
      }
      if (obj.type === 'relationship') {
        if (!obj.relationship_type) errors.push(`Relationship "${obj.id}" missing "relationship_type"`);
        if (!obj.source_ref) errors.push(`Relationship "${obj.id}" missing "source_ref"`);
        if (!obj.target_ref) errors.push(`Relationship "${obj.id}" missing "target_ref"`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
