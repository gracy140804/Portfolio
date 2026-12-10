import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  filterProjects,
  getProjectById,
  getCategoryCounts,
  resolveResumeTemplate,
} from './portfolio-data.js';

test('filterProjects returns all projects by default and 3 featured resume highlights', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 9);
  const featured = filterProjects(PROJECTS, 'featured');
  assert.equal(featured.length, 3);
  assert.deepEqual(
    featured.map((p) => p.id),
    ['zway-taxi', 'sweet-heaven', 'redoyoou']
  );
});

test('filterProjects filters by ecommerce, web, and ai categories accurately', () => {
  const ecommerce = filterProjects(PROJECTS, 'ecommerce');
  assert.equal(ecommerce.length, 2);
  assert.ok(ecommerce.every((p) => p.category === 'ecommerce'));

  const ai = filterProjects(PROJECTS, 'ai');
  assert.equal(ai.length, 1);
  assert.equal(ai[0].id, 'telehealth-ai');
});

test('getProjectById returns matching project or null', () => {
  const zway = getProjectById(PROJECTS, 'zway-taxi');
  assert.equal(zway?.title, 'Zway Taxi');
  assert.equal(getProjectById(PROJECTS, 'nonexistent'), null);
});

test('getCategoryCounts computes exact totals for filter tabs', () => {
  const counts = getCategoryCounts(PROJECTS);
  assert.deepEqual(counts, {
    all: 9,
    featured: 3,
    ecommerce: 2,
    web: 6,
    ai: 1,
  });
});

test('resolveResumeTemplate validates layout mode with editorial default', () => {
  assert.equal(resolveResumeTemplate('editorial'), 'editorial');
  assert.equal(resolveResumeTemplate('classic'), 'classic');
  assert.equal(resolveResumeTemplate('unknown'), 'editorial');
});
