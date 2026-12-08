const BASE_URL = 'http://localhost:3000';

const user = { 'X-Login': 'user1', 'X-Password': 'password123' };
const admin = { 'X-Login': 'admin1', 'X-Password': 'password123' };

let passed = 0;
let failed = 0;

const test = async (name, path, { method = 'GET', headers = {}, body } = {}, expected) => {
  console.log(`\n[TEST] ${name}`);
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    console.log('Status:', response.status, `(expected ${expected})`);
    if (data) console.log('Data:', data);

    if (response.status === expected) {
      passed++;
    } else {
      failed++;
      console.log('  -> FAILED');
    }
  } catch (error) {
    failed++;
    console.error('Error:', error.message);
  }
};

const runTests = async () => {
  console.log('--- Running API Tests ---');

  await test('GET /documents without credentials', '/documents', {}, 401);
  await test('GET /documents as user', '/documents', { headers: user }, 200);
  await test('GET /employees as user (forbidden)', '/employees', { headers: user }, 403);
  await test('GET /employees as admin', '/employees', { headers: admin }, 200);
  await test(
    'POST /documents as user',
    '/documents',
    { method: 'POST', headers: user, body: { title: 'Test Doc', content: '...' } },
    201
  );
  await test(
    'POST /documents without title',
    '/documents',
    { method: 'POST', headers: user, body: { content: '...' } },
    400
  );
  await test('DELETE /documents/1 as admin', '/documents/1', { method: 'DELETE', headers: admin }, 204);
  await test('DELETE /documents/999999 (not found)', '/documents/999999', { method: 'DELETE', headers: admin }, 404);
  await test('GET /non-existent', '/non-existent', { headers: admin }, 404);

  console.log(`\n--- Tests finished: ${passed} passed, ${failed} failed ---`);
  process.exit(failed ? 1 : 0);
};

runTests();
