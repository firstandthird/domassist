import domassist from '../domassist.js';
import { test, expect } from 'vitest';

const setup = (total) => {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < total; i += 1) {
    const div = document.createElement('div');
    domassist.addClass(div, 'test-divs');
    domassist.addClass(div, `div-${i}`);
    frag.appendChild(div);
  }
  return frag;
};

const teardown = (el) => {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};

test('html - add html single element', () => {
  const el = domassist.findOne('#domassist');
  domassist.html(el, 'hello world');
  expect(el.innerHTML, 'New HTML was added to the element').toBe('hello world');
});

test('html - add html multiple elements', () => {
  const el = domassist.findOne('#domassist');
  const total = 5;

  el.appendChild(setup(total));
  let els = domassist.find('.test-divs');
  domassist.html(els, 'hello world');
  // not a live nodelist so need to get the divs again
  els = domassist.find('.test-divs');
  const count = els.filter((item) => item.innerHTML === 'hello world');
  expect(count.length, 'New HTML was added to all the elements').toBe(total);
  teardown(el);
});

test('html - remove html', () => {
  const el = domassist.findOne('#domassist');
  domassist.html(el, '');
  expect(el.innerHTML, 'HTML removed from element').toBe('');
});
