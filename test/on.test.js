import domassist from '../domassist.js';
import { test, expect } from 'vitest';

test('Events - on single element', () => {
  const el = domassist.findOne('#domassist');
  expect.assertions(1);
  el.innerHTML = `
    <a href="#">Click</a>
  `;
  const link = domassist.findOne('a');

  domassist.on(link, 'click', e => {
    expect(e instanceof MouseEvent, 'Event fired').toBeTruthy();
  });

  link.click();
});

test('Events - on multiple elements', () => {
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
  domassist.on(links, 'click', e => {
    expect(e.target.id, `Link with id of link-${index} fired`).toBe(`link-${index}`);
  });
  links.forEach((item) => {
    item.click();
    index += 1;
  });
});
