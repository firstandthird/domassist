import domassist from '../domassist.js';
import { test, expect } from 'vitest';
import { teardown } from './setup.js';

test('ready', async () => {
  // if you add more assertions update this number
  const assertions = 3;

  expect.assertions(assertions);

  domassist.ready(() => {
    const x = 1;
    expect(x === 1, '1st ready() fired').toBeTruthy();
  });
  domassist.ready(() => {
    const x = 2;
    expect(x === 2, '2nd ready() fired').toBeTruthy();
  });
  domassist.ready(() => {
    const x = 3;
    expect(x === 3, '3rd ready() fired').toBeTruthy();
  });
  await new Promise(resolve => domassist.ready(resolve));
});

test('findOne', () => {
  const el = domassist.find('#domassist');

  el[0].innerHTML = `
    <ul id="list">
      <li id="firstItem">Test1</li>
      <li>Test2</li>
    </ul>
    <p class="para1">p1</p>
    <p class="para2"><span>p2</span></p>
  `;

  expect(domassist.findOne('#list'), 'Element found').toBeTruthy();
  expect(domassist.findOne('#fake'), 'Element not found').toBeFalsy();
  const firstItem = domassist.findOne('#firstItem');
  expect(firstItem.innerHTML, 'ID selector found with value of Test1').toBe('Test1');
  const para = domassist.findOne('.para1');
  expect(para.innerHTML, 'Class selector found with value of p1').toBe('p1');
  const elWithContext = domassist.findOne('span', '.para2');
  expect(elWithContext.innerHTML, 'Correct element with context found').toBe('p2');
  teardown(el);
});

test('matches', () => {
  const el = domassist.findOne('#domassist');

  el.innerHTML = `
    <div class="test"></div>
  `;

  const matcher = domassist.findOne('div', el);
  expect(domassist.matches(matcher, '.test'), 'Matches').toBeTruthy();
});

test('Events - delegate', () => {
  expect.assertions(1);
  const el = domassist.findOne('#domassist');

  domassist.delegate(el, 'click', 'button', e => {
    expect(e instanceof MouseEvent, 'Event fired').toBeTruthy();
  });

  el.innerHTML = `
    <button type="button">Click</button>
  `;

  const button = domassist.findOne('button', el);

  button.click();
});

test('Events - once', () => {
  const el = domassist.findOne('#domassist');

  el.innerHTML = `
    <a href="#">Click</a>
  `;

  const link = domassist.findOne('a', el);

  let clicks = 0;

  domassist.once(link, 'click', e => {
    clicks++;
  });

  link.click();
  link.click();
  link.click();

  expect(clicks, 'Only fired once').toBe(1);
});

test('Events - hover', () => {
  expect.assertions(4);
  const el = domassist.findOne('#domassist');

  el.innerHTML = `
    <div style="height: 100px; width: 100px;"></div>
  `;

  const box = domassist.findOne('div', el);

  domassist.hover(box, e => {
    expect(e instanceof MouseEvent, 'Enter fired').toBeTruthy();
    expect(e.type, 'Correct event').toBe('mouseenter');
  }, e => {
    expect(e instanceof MouseEvent, 'Leave fired').toBeTruthy();
    expect(e.type, 'Correct event').toBe('mouseleave');
  });

  box.dispatchEvent(new MouseEvent('mouseenter'));
  box.dispatchEvent(new MouseEvent('mouseleave'));
});
