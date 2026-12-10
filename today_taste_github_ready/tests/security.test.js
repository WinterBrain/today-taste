'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startServer, api, login } = require('./helpers');

async function withAdmin(t) {
  const server = await startServer({ seed: false });
  t.after(() => server.stop());
  const user = { name: 'Test Admin', username: 'test-admin', password: 'old-test-password' };
  const setup = await api(server.base, '/api/auth/bootstrap', { method: 'POST', body: user });
  assert.equal(setup.status, 200);
  return { base: server.base, user };
}

test('password change invalidates previously issued sessions', async t => {
  const { base, user } = await withAdmin(t);
  const token = await login(base, user.username, user.password);
  const newPassword = 'new-test-password';
  assert.equal((await api(base, '/api/auth/change-password', { method: 'POST', token, body: { currentPassword: user.password, newPassword } })).status, 200);
  assert.equal((await api(base, '/api/auth/me', { token })).status, 401);
  const next = await login(base, user.username, newPassword);
  assert.equal((await api(base, '/api/auth/me', { token: next })).status, 200);
});

test('only one concurrent password change for the same session can succeed', async t => {
  const { base, user } = await withAdmin(t);
  const token = await login(base, user.username, user.password);
  const results = await Promise.all(['next-password-one', 'next-password-two'].map(newPassword =>
    api(base, '/api/auth/change-password', { method: 'POST', token, body: { currentPassword: user.password, newPassword } })));
  assert.deepEqual(results.map(r => r.status).sort(), [200, 401]);
});

test('repeated failed logins are rate limited', async t => {
  const server = await startServer({ seed: false });
  t.after(() => server.stop());
  for (let i = 0; i < 10; i++) {
    assert.equal((await api(server.base, '/api/auth/login', { method: 'POST', body: {} })).status, 401);
  }
  assert.equal((await api(server.base, '/api/auth/login', { method: 'POST', body: {} })).status, 429);
});

test('repeated public submissions are rate limited', async t => {
  const server = await startServer({ seed: false });
  t.after(() => server.stop());
  for (let i = 0; i < 30; i++) {
    assert.equal((await api(server.base, '/api/public/applications', { method: 'POST', body: {} })).status, 400);
  }
  assert.equal((await api(server.base, '/api/public/applications', { method: 'POST', body: {} })).status, 429);
});
