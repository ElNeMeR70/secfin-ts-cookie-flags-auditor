import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-cookie-flags-auditor', () => {
  assert.equal(mod.auditSetCookie('__Host-sid=1; Path=/; Secure; HttpOnly; SameSite=Lax').hardened, true);
});
