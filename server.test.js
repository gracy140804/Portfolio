import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from './server.js';

function startTestServer() {
  const app = createApp();
  const server = http.createServer(app);
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

test('serves index.html, static assets, and subpages while blocking server files', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const homeRes = await fetch(`${baseUrl}/`);
    assert.equal(homeRes.status, 200);
    const homeHtml = await homeRes.text();
    assert.ok(homeHtml.includes('Gracy V'));

    const cssRes = await fetch(`${baseUrl}/style.css`);
    assert.equal(cssRes.status, 200);

    const jsRes = await fetch(`${baseUrl}/script.js`);
    assert.equal(jsRes.status, 200);

    const dataRes = await fetch(`${baseUrl}/portfolio-data.js`);
    assert.equal(dataRes.status, 200);

    const resumeRes = await fetch(`${baseUrl}/assets/aistudio/Gracy_V_Resume_ee27b7e2.pdf`);
    assert.equal(resumeRes.status, 200);

    const staticResumeRes = await fetch(`${baseUrl}/assets/Gracy_V_Resume.pdf`);
    assert.equal(staticResumeRes.status, 200);

    const imgRes = await fetch(`${baseUrl}/images/wordpress-profile.jpg`);
    assert.equal(imgRes.status, 200);

    const resumePageRes = await fetch(`${baseUrl}/resume.html`);
    assert.equal(resumePageRes.status, 200);
    const resumeHtml = await resumePageRes.text();
    assert.ok(resumeHtml.includes('Redoyoou'));
    assert.ok(resumeHtml.includes('Sutherland Global Services'));

    const wpRes = await fetch(`${baseUrl}/wordpress-projects.html`);
    assert.equal(wpRes.status, 200);

    const teleRes = await fetch(`${baseUrl}/telehealth-project.html`);
    assert.equal(teleRes.status, 200);

    const blockedRes = await fetch(`${baseUrl}/server.js`);
    assert.equal(blockedRes.status, 404);

    const blockedTestRes = await fetch(`${baseUrl}/portfolio.test.js`);
    assert.equal(blockedTestRes.status, 404);

    const pkgRes = await fetch(`${baseUrl}/package.json`);
    assert.equal(pkgRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
