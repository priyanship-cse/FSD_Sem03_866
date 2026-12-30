import { describe, it, expect } from 'vitest';
import { signToken, verifyToken } from '../utils/jwt';
import { getExternalSourcesStatus } from '../services/govtAdapter.service';

describe('GOVT TRACK Core Utilities', () => {
  it('should sign and verify JWT tokens', () => {
    const token = signToken({
      userId: 'user-123',
      email: 'citizen@govtrack.in',
      role: 'CITIZEN',
    });
    const decoded = verifyToken(token);
    expect(decoded.userId).toBe('user-123');
    expect(decoded.email).toBe('citizen@govtrack.in');
    expect(decoded.role).toBe('CITIZEN');
  });

  it('should return external source adapters marked as DEMO', () => {
    const sources = getExternalSourcesStatus();
    expect(sources.length).toBeGreaterThan(0);
    expect(sources.every((s) => s.mode === 'DEMO')).toBe(true);
  });
});
