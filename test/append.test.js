import domassist from '../domassist.js';
import { test, expect } from 'vitest';

const teardown = (el) => {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};

test('append, string', () => {
  const el = domassist.findOne('#domassist');
  domassist.append(el, '<div id="new"></div>');
  const sibling = el.lastElementChild;
  expect(sibling, 'String element value appended').toBeTruthy();
  teardown(el);
});

test('append, Node', () => {
  const el = domassist.findOne('#domassist');
  const div = document.createElement('div');
  div.id = 'new';
  domassist.append(el, div);
  const sibling = el.lastElementChild;
  expect(sibling, 'Node element value appended').toBeTruthy();
  teardown(el);
});
