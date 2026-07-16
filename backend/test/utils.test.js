const test = require('node:test');
const assert = require('node:assert/strict');

const { generateOrderNumber } = require('../dist/shared/utils/orderNumber.util');
const { generateSlug } = require('../dist/shared/utils/slug.util');
const {
  buildPaginationMeta,
  paginationToSkip,
  parsePagination,
} = require('../dist/shared/utils/pagination.util');

test('generateOrderNumber uses RH-YYYY-NNNN format', () => {
  const year = new Date().getFullYear();

  assert.equal(generateOrderNumber(7), `RH-${year}-0007`);
  assert.equal(generateOrderNumber(123), `RH-${year}-0123`);
});

test('generateSlug removes accents and normalizes separators', () => {
  assert.equal(generateSlug('Radiadores Huaman - Camioneta 4x4'), 'radiadores-huaman-camioneta-4x4');
  assert.equal(generateSlug('Enfriadores de Aceite'), 'enfriadores-de-aceite');
});

test('parsePagination applies defaults and caps the limit', () => {
  assert.deepEqual(parsePagination({ page: '0', limit: 'abc' }), { page: 1, limit: 12 });
  assert.deepEqual(parsePagination({ page: '3', limit: '200' }), { page: 3, limit: 50 });
});

test('pagination helpers calculate metadata and skip', () => {
  const params = { page: 2, limit: 10 };

  assert.deepEqual(buildPaginationMeta(35, params), {
    page: 2,
    limit: 10,
    total: 35,
    totalPages: 4,
    hasNext: true,
    hasPrev: true,
  });
  assert.equal(paginationToSkip(params), 10);
});
