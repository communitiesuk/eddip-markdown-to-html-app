import { t as push, x as escape_html, v as pop, y as getContext } from './index-9UgaEMZj.js';
import './client-CMJgVFgp.js';
import './exports-BzHwARwz.js';

function context() {
  return getContext("__request__");
}
const page$1 = {
  get error() {
    return context().page.error;
  },
  get status() {
    return context().page.status;
  }
};
const page = page$1;
function Error$1($$payload, $$props) {
  push();
  $$payload.out.push(`<h1>${escape_html(page.status)}</h1> <p>${escape_html(page.error?.message)}</p>`);
  pop();
}

export { Error$1 as default };
//# sourceMappingURL=error.svelte-Da-ksjVo.js.map
