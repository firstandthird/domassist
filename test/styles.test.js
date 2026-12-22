import domassist from '../domassist.js';
import { test, expect } from 'vitest';

const teardown = (el) => {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};

test('styles - Selector', () => {
  const el = domassist.findOne('#domassist');

  el.innerHTML = `
    <p>p1</p>
    <p>p2</p>
  `;

  const els = domassist.find('p');
  domassist.styles('p', {
    width: '100px',
    height: '150px'
  });
  expect(els[0].style.width, 'width on first el set correctly').toBe('100px');
  expect(els[0].style.height, 'height on first el set correctly').toBe('150px');
  expect(els[1].style.width, 'width on second el set correctly').toBe('100px');
  expect(els[1].style.height, 'height on second el set correctly').toBe('150px');
  teardown(el);
});

test('styles - Array', () => {
  const el = domassist.findOne('#domassist');

  el.innerHTML = `
    <p>p1</p>
    <p>p2</p>
  `;

  const els = domassist.find('p');
  domassist.styles(els, {
    width: '100px',
    height: '150px'
  });

  expect(els[0].style.width, 'width on first el set correctly').toBe('100px');
  expect(els[0].style.height, 'height on first el set correctly').toBe('150px');
  expect(els[1].style.width, 'width on second el set correctly').toBe('100px');
  expect(els[1].style.height, 'height on second el set correctly').toBe('150px');
  teardown(el);
});
