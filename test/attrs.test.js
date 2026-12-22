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

test('addAttrs - div attributes', () => {
  const el = domassist.findOne('#domassist');
  el.appendChild(setup(5));
  let testDiv = domassist.findOne('.div-0');
  domassist.addAttrs(testDiv, {
    id: 'new-id',
    title: 'this is a title',
    testAttr: 'data attribute',
  });
  testDiv = domassist.findOne('.div-0');
  expect(testDiv.id, 'ID attribute added').toBe('new-id');
  expect(testDiv.title, 'Title attribute added').toBe('this is a title');
  expect(testDiv.dataset.testAttr, 'Data attribute added').toBe('data attribute');
  teardown(el);
});

test('addAttrs - anchor attributes', () => {
  const el = domassist.findOne('#domassist');
  el.appendChild(document.createElement('a'));
  let testAnchor = domassist.findOne('a');
  domassist.addAttrs(testAnchor, {
    id: 'anchor-id',
    title: 'this is a title',
    href: 'http://google.com',
    testAttr: 'data attribute',
  });
  testAnchor = domassist.findOne('a');
  expect(testAnchor.id, 'ID attribute added').toBe('anchor-id');
  expect(testAnchor.title, 'Title attribute added').toBe('this is a title');
  expect(testAnchor.href, 'HREF attribute added').toBe('http://google.com/');
  expect(testAnchor.dataset.testAttr, 'Data attribute added').toBe('data attribute');
  teardown(el);
});

test('addAttrs - multiple elements', () => {
  const el = domassist.findOne('#domassist');
  el.appendChild(setup(5));
  let testDivs = domassist.find('.test-divs');
  domassist.addAttrs(testDivs, {
    title: 'this is a title',
    testAttr: 'data attribute',
  });
  testDivs = domassist.find('.test-divs');
  testDivs.forEach((item, index) => {
    expect(item.title, `Attributes added to div-${index + 1} correctly`).toBe('this is a title');
  });
  teardown(el);
});
