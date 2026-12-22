import domassist from '../domassist.js';
import { test, expect } from 'vitest';

const classes = ['class-1', 'class-2', 'class-3'];
const setup = (el) => {
  el.innerHTML = `<div id="div-0" class="test-divs"><p>paragraph-0</p></div>
    <div id="div-1" class="test-divs"><p>paragraph-1</p></div>
    <div id="div-2" class="test-divs"><p>paragraph-2</p></div>
    <div id="div-3" class="test-divs"><p>paragraph-3</p></div>
    <div id="div-4" class="test-divs"><p>paragraph-4</p></div>`;
};

const teardown = (el) => {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};

test('addClass, hasClass, removeClass, toggleClass', () => {
  const el = domassist.findOne('#domassist');

  expect(!domassist.hasClass(el, 'testClass'), 'Does not have test class').toBeTruthy();
  domassist.addClass(el, 'testClass');
  expect(domassist.hasClass(el, 'testClass'), 'Class added').toBeTruthy();
  domassist.removeClass(el, 'testClass');
  expect(!domassist.hasClass(el, 'testClass'), 'test class removed').toBeTruthy();

  el.innerHTML = '<div></div>';
  domassist.toggleClass(el.firstChild, 'new-class');
  expect(domassist.hasClass(el.firstChild, 'new-class'), 'toggleClass - class list should contain "new-class"').toBeTruthy();
  domassist.toggleClass(el.firstChild, 'new-class');
  expect(domassist.hasClass(el.firstChild, 'new-class'), 'toggleClass - class list should not contain "new-class"').toBeFalsy();

  teardown(el);
});

test('addClass - single element / multiple classes', () => {
  const el = domassist.findOne('#domassist');
  domassist.addClass(el, classes);
  expect(el.classList.length, 'Three classes added to single element').toBe(3);
});

test('addClass - multiple elements / multiple classes', () => {
  const el = domassist.findOne('#domassist');
  const total = 5;
  setup(el);
  domassist.addClass('.test-divs', classes);
  const divs = domassist.find('.test-divs');
  const count = divs.filter((div) => {
    const totalClasses = classes.filter((cls) => div.classList.contains(cls));
    return totalClasses.length === 3;
  });
  expect(count.length, 'All elements got classes added').toBe(total);
  teardown(el);
});

test('removeClass - single element / multiple classes', () => {
  const el = domassist.findOne('#domassist');
  domassist.addClass(el, classes);
  domassist.removeClass(el, classes);
  expect(el.classList.length, 'Three classes removed from single element').toBe(0);
});

test('removeClass - multiple elements / multiple classes', () => {
  const el = domassist.findOne('#domassist');
  setup(el);
  domassist.addClass('.test-divs', classes);
  domassist.removeClass('.test-divs', classes);
  const divs = domassist.find('.test-divs');
  const count = divs.filter((div) => {
    const totalClasses = classes.filter((cls) => div.classList.contains(cls));
    return totalClasses.length === 3;
  });
  expect(count.length, 'All classes removed from elements').toBe(0);
  teardown(el);
});

test('hasClass - selector', () => {
  const el = domassist.findOne('#domassist');
  setup(el);
  expect(domassist.hasClass('.test-divs', 'test-divs'), 'selector with existing element').toBe(true);
  expect(domassist.hasClass('.nope', 'test-divs'), 'selector with non-existing element').toBe(false);
  const testDiv = document.querySelector('.test-divs');
  expect(domassist.hasClass(testDiv, 'test-divs'), 'dom node').toBe(true);
  const nonEl = document.querySelector('.nope');
  expect(domassist.hasClass(nonEl, 'test-divs'), 'false if element doesnt exist').toBe(false);
  teardown(el);
});

test('toggleClass - multiple elements', () => {
  const el = domassist.findOne('#domassist');
  const total = 5;
  const cls = 'toggle';

  setup(el);
  domassist.toggleClass('.test-divs', cls);
  const divs = domassist.find('.test-divs');
  let count = divs.filter(div => div.classList.contains(cls));
  expect(count.length, 'All elements got classes added').toBe(total);

  domassist.toggleClass(domassist.find('.test-divs'), cls);
  count = divs.some(div => div.classList.contains(cls));
  expect(count, 'All elements got classes removed').toBeFalsy();

  teardown(el);
});
