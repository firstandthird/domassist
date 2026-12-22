import domassist from '../domassist.js';
import { test, expect } from 'vitest';

test('closest', () => {
  const el = domassist.findOne('#domassist');
  const levels = 4;
    // clean up test dom
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
  function addNode(num) {
    const node = document.createElement('div');
    node.innerText = num;
    node.classList.add(`level-${num}`);
    const children = el.children;
    if (children.length) {
      const child = domassist.findOne(`.level-${num - 1}`);
      child.appendChild(node);
    } else {
      el.appendChild(node);
    }
  }
  for (let i = 0; i < levels; i += 1) {
    addNode(i + 1);
  }
  const startEl = domassist.findOne(`.level-${levels}`);
  let count = levels - 1;
  while (count) {
    expect(domassist.closest(startEl, `.level-${count}`), `Should find element with class of level-${count}`).toBeTruthy();
    --count;
  }
  expect(domassist.closest(startEl, '.level-a'), "Shouldnt't find element with class of level-a").toBeFalsy();
});

test('closest of button element', () => {
  const el = document.createElement('div');

  el.innerHTML = '<button><span>Test</span></button>';
  const button = el.firstElementChild;
  expect(domassist.closest(button, 'button'), 'Closest matches given element too').toBe(button);
});

test('closest of an element without parentElement', () => {
  const node = document.createElement('div');
  node.className = 'svg-wrapper';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  node.appendChild(svg);

  const closest = domassist.closest(svg, '.svg-wrapper');

  expect(closest, 'Found closest').toBe(node);
});
