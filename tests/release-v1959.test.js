import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUILTIN_RECIPES, INGREDIENTS, isNewRecipe } from '../src/recipes.js';
import { RECIPE_BATCHES } from '../src/recipe-data.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.59 release: version, cache v179 and the 2026-12-15 recipe batch', () => {
  assert.match(read('package.json'), /"version": "1\.9\.61"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.61</g) || []).length, 2);
  assert.match(html, /styles\.css\?v=181/);
  assert.match(html, /src\/app\.js\?v=181/);
  const sw = read('sw.js');
  assert.match(sw, /CACHE_VERSION = 'v181';/);
  assert.match(sw, /styles\.css\?v=181'/);
  assert.match(sw, /src\/app\.js\?v=181'/);
  const batch = RECIPE_BATCHES['2026-12-15'];
  assert.equal(batch.length, 8);
  const recipes = batch.map((id) => BUILTIN_RECIPES.find((r) => r.id === id));
  assert.equal(recipes.filter((r) => r.cat === 'greek').length, 5);
  assert.equal(recipes.filter((r) => r.cat === 'raw').length, 3);
  for (const r of recipes) {
    assert.ok(r.name.el && r.name.en && r.steps.el.length > 40, r.id);
    for (const id of [...r.ingredients, ...r.optional]) assert.ok(INGREDIENTS[id], `${r.id}: ${id}`);
    assert.equal(isNewRecipe(r, '2026-12-15'), true);
    assert.equal(isNewRecipe(r, '2027-01-13'), true);
    assert.equal(isNewRecipe(r, '2027-01-14'), false);
    assert.equal(isNewRecipe(r, '2026-12-14'), false);
  }
  const ids = BUILTIN_RECIPES.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
  const names = BUILTIN_RECIPES.map((r) => r.name.el.toLowerCase());
  assert.equal(new Set(names).size, names.length);
});
