import domassist from '../domassist.js';
import { test, expect } from 'vitest';

const teardown = (el) => {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};

test('remove, Node', () => {
  const el = domassist.findOne('#domassist');
  const div = document.createElement('div');
  div.id = 'new';
  domassist.append(el, div);

  expect(domassist.findOne(div), 'node exist before removing').toBeTruthy();
  domassist.remove(div);
  expect(!domassist.findOne('#new'), 'node was removed').toBeTruthy();

  teardown(el);
});

test('remove, selector', () => {
  const el = domassist.findOne('#domassist');
  const div = document.createElement('div');
  div.id = 'new';
  domassist.append(el, div);

  expect(domassist.findOne('#new'), 'element exist before removing').toBeTruthy();
  domassist.remove('#new');
  expect(!domassist.findOne('#new'), 'element was removed').toBeTruthy();

  teardown(el);
});

test('remove, multiple elements', () => {
  const el = domassist.findOne('#domassist');
  const div = document.createElement('div');
  div.className = 'new';
  const divTwo = div.cloneNode();
  domassist.append(el, div);
  domassist.append(el, divTwo);

  expect(el.childNodes.length, 'elements exist before removing').toBe(2);
  domassist.remove('.new');
  expect(el.childNodes.length, 'elements were removed').toBe(0);

  teardown(el);
});

test('remove, selector in context', () => {
  const el = domassist.findOne('#domassist');
  const container = document.createElement('div');
  container.id = 'container';
  const content = document.createElement('div');
  content.className = 'content';
  const contentTwo = content.cloneNode();
  domassist.append(el, content);
  domassist.append(container, contentTwo);
  domassist.append(el, container);

  expect(domassist.find('.content').length, 'elements exist before removing').toBe(2);
  domassist.remove('.content', container);
  expect(domassist.find('.content').length, 'element was removed').toBe(1);
  expect(domassist.findOne('.content').parentNode.id, 'element was removed from its context').toBe('domassist');

  teardown(el);
});

test('remove, not matched selector', () => {
  const el = domassist.findOne('#domassist');
  expect(() => domassist.remove('.new'), 'no error thrown on non-matched selector').not.toThrow();
  teardown(el);
});
