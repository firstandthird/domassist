import domassist from '../domassist.js';
import { test, expect } from 'vitest';

test('Custom event', () => {
  const el = domassist.findOne('#domassist');
  expect.assertions(1);
  el.innerHTML = `
    <a href="#">Click</a>
  `;
  const link = domassist.findOne('a');

  domassist.on(link, 'foo', e => {
    expect(true, 'Event fired').toBeTruthy();
  });

  domassist.fire(link, 'foo');
});

test('Custom event with data', () => {
  const el = domassist.findOne('#domassist');
  expect.assertions(1);
  el.innerHTML = `
    <a href="#">Click</a>
  `;
  const link = domassist.findOne('a');

  domassist.on(link, 'foo', e => {
    expect(e.detail.a, 'Event has data').toBe('b');
  });

  domassist.fire(link, 'foo', {
    detail: {
      a: 'b'
    }
  });
});

test('Custom Events - on multiple elements', () => {
  const el = domassist.findOne('#domassist');
  expect.assertions(4);
  el.innerHTML = `
    <a id="link-1" href="#">Click</a>
    <a id="link-2" href="#">Click</a>
    <a id="link-3" href="#">Click</a>
    <a id="link-4" href="#">Click</a>
  `;
  const links = domassist.find('a', el);
  let index = 1;
  domassist.on(links, 'foo', e => {
    expect(e.target.id, `Link with id of link-${index} fired`).toBe(`link-${index}`);
    index++;
  });

  domassist.fire(links, 'foo');
});

test('Custom Events - Bubbles by default', () => {
  expect.assertions(1);
  const el = domassist.findOne('#domassist');
  el.innerHTML = `
    <a id="link-1" href="#">Click</a>
    <a id="link-2" href="#">Click</a>
    <a id="link-3" href="#">Click</a>
    <a id="link-4" href="#">Click</a>
  `;
  domassist.on(el, 'foo', () => {
    expect(true, 'Event caught on parent').toBeTruthy();
  });

  domassist.fire('#link-1', 'foo');
});

test('Custom Events - Bubble can be overridden', () => {
  const el = domassist.findOne('#domassist');
  el.innerHTML = `
    <a id="link-1" href="#">Click</a>
    <a id="link-2" href="#">Click</a>
    <a id="link-3" href="#">Click</a>
    <a id="link-4" href="#">Click</a>
  `;
  domassist.on(el, 'foo', () => {
    expect.fail('Event caught on parent');
  });

  domassist.fire('#link-1', 'foo', { bubbles: false });
  expect(true, 'Event not caught on parent').toBeTruthy();
});
