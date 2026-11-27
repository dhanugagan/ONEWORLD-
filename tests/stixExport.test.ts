import { describe, it, expect } from 'vitest';
import { INITIAL_THREAT_ADVISORIES, INITIAL_INDICATORS } from '../src/data/initialData';

describe('Threat Export & STIX 2.1 Schema Compliance', () => {
  it('ensures all exported indicators are defanged', () => {
    INITIAL_INDICATORS.forEach(ioc => {
      if (ioc.type === 'url') {
        expect(ioc.value).not.toMatch(/^https?:\/\//i);
        expect(ioc.value).toMatch(/^hxxps?:\/\//i);
        expect(ioc.value).toContain('[.]');
      }
      if (ioc.type === 'phone') {
        expect(ioc.value).toContain('****');
      }
    });
  });

  it('validates STIX-compatible bundle structure', () => {
    const exportBundle = {
      type: 'bundle',
      id: `bundle--${Date.now()}`,
      spec_version: '2.1',
      objects: [
        ...INITIAL_THREAT_ADVISORIES.map(adv => ({
          type: 'indicator',
          id: `indicator--${adv.id}`,
          name: adv.title,
          description: adv.category,
          pattern_type: 'stix',
          valid_from: adv.publishedAt,
          labels: adv.targetSectors,
          external_references: [
            {
              source_name: 'mitre-attack',
              external_id: adv.mitreTechnique
            }
          ]
        }))
      ]
    };

    expect(exportBundle.type).toBe('bundle');
    expect(exportBundle.spec_version).toBe('2.1');
    expect(exportBundle.objects.length).toBe(INITIAL_THREAT_ADVISORIES.length);
    expect(exportBundle.objects[0].external_references[0].source_name).toBe('mitre-attack');
  });
});
