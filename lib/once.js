import on from './on.js';
import off from './off.js';

function once(el, event, run, capture = false) {
  on(el, event, e => {
    off(el, event);
    run(e);
  }, capture);
}

export default once;
