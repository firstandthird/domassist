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

test('modify - add class', () => {
  const el = domassist.findOne('#domassist');
  domassist.modify(el, {
    addClass: 'testing',
  });
  expect(domassist.hasClass(el, 'testing'), 'Class added').toBeTruthy();
});

test('modify - remove class', () => {
  const el = domassist.findOne('#domassist');
  domassist.modify(el, {
    addClass: 'testing',
  });
  domassist.modify(el, {
    removeClass: 'testing'
  });
  expect(domassist.hasClass(el, 'testing'), 'Class removed').toBeFalsy();
});

test('modify - attributes', () => {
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

test('modify - html', () => {
  const el = domassist.findOne('#domassist');
  domassist.modify(el, {
    html: 'hello world'
  });
  expect(el.innerHTML, 'HTML added').toBe('hello world');
});
//
test('modify - events', () => {
  expect.assertions(5);
  const el = domassist.findOne('#domassist');
  el.innerHTML = `
    <a style="display: block; height: 100px; width: 100px;" href="#">Click</a>
  `;
  const link = domassist.findOne('a');
  domassist.modify(link, {
    events: {
      click: (e) => {
        expect(e instanceof MouseEvent, 'Click event fired').toBeTruthy();
      },
      mouseenter: (e) => {
        expect(e instanceof MouseEvent, 'Enter fired').toBeTruthy();
        expect(e.type, 'Correct event').toBe('mouseenter');
      },
      mouseleave: (e) => {
        expect(e instanceof MouseEvent, 'Leave fired').toBeTruthy();
        expect(e.type, 'Correct event').toBe('mouseleave');

      }
    }
  });

  link.click();
  link.dispatchEvent(new MouseEvent('mouseenter'));
  link.dispatchEvent(new MouseEvent('mouseleave'));
});
test('modify - styles', () => {
  const el = domassist.findOne('#domassist');
  el.innerHTML = `
    <p>p1</p>
    <p>p2</p>
  `;
  const els = domassist.find('p');
  domassist.modify(els, {
    styles: {
      width: '100px',
      height: '150px',
    }
  });

  expect(els[0].style.width, 'width on first el set correctly').toBe('100px');
  expect(els[0].style.height, 'height on first el set correctly').toBe('150px');
  expect(els[1].style.width, 'width on second el set correctly').toBe('100px');
  expect(els[1].style.height, 'height on second el set correctly').toBe('150px');
  teardown(el);
});
