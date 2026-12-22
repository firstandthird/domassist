import domassist from '../domassist.js';
import { test, expect } from 'vitest';

const setup = (total) => {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < total; i += 1) {
    const div = document.createElement('div');
    domassist.addClass(div, 'test-divs');
    domassist.addClass(div, `div-${i}`);
    const p = document.createElement('p');
    p.innerHTML = `paragraph-${1}`;
    div.appendChild(p);
    frag.appendChild(div);
  }
  return frag;
};

const teardown = (el) => {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};

test('find - string selector', () => {
  const el = document.getElementById('domassist');
  const total = 5;
  el.appendChild(setup(5));
  const els = domassist.find('.test-divs');
  expect(Array.isArray(els), 'Returned value should be an array').toBeTruthy();
  expect(els.length, `Number of returned items should be ${total}`).toBe(total);
  teardown(el);
});

test('find - from document', () => {
  const el = domassist.find('body')[0];
  expect(el, 'Should have a context of document if none provided.').toBe(document.body);
});

test('find - DOM Node', () => {
  const el = document.getElementById('domassist');
  expect(Array.isArray(domassist.find(el)), 'Passed DOM node is returned as an array').toBeTruthy();
  expect(domassist.find(el).length, 'Number of returned items should be 1').toBe(1);
  expect(domassist.find(window)[0], 'It works with the window object').toBe(window);

  teardown(el);
});

test('find - invalid selector', () => {
  expect(domassist.find('hello').length, 'Pass non-existent selector returns empty array').toBe(0);
});

test('find - element with context', () => {
  const el = document.getElementById('domassist');
  el.appendChild(setup(5));
  const para = domassist.find('p', '.div-1');
  expect(Array.isArray(para), 'Pass selector with context should return an array').toBeTruthy();
  expect(para.length, 'Number of return items should be 1').toBe(1);
  expect(para[0].innerHTML, 'Element\'s copy should be "paragraph-1"').toBe('paragraph-1');
  teardown(el);
});

test('find - pass NodeList', () => {
  const el = document.getElementById('domassist');
  el.appendChild(setup(5));
  const divs = domassist.find(document.querySelectorAll('.test-divs'));
  expect(Array.isArray(divs), 'NodeList returned as an array').toBeTruthy();
  expect(divs.length, 'NodeList returned with 5 items').toBe(5);
  teardown(el);
});
