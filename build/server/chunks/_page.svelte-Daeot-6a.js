import { z as attr, F as attr_class, x as escape_html, G as clsx } from './index-9UgaEMZj.js';

function Button($$payload, $$props) {
  let {
    textContent = void 0,
    noPadding = false,
    formButton = false
  } = $$props;
  let buttonClass = "govuk-button";
  if (noPadding) {
    $$payload.out.push("<!--[-->");
    {
      $$payload.out.push("<!--[!-->");
      {
        $$payload.out.push("<!--[!-->");
        {
          $$payload.out.push("<!--[!-->");
          {
            $$payload.out.push("<!--[!-->");
            $$payload.out.push(`<button${attr("type", formButton ? "submit" : "button")}${attr_class(clsx(buttonClass), "svelte-1j56lyv")} data-module="govuk-button">${escape_html(textContent)}</button>`);
          }
          $$payload.out.push(`<!--]-->`);
        }
        $$payload.out.push(`<!--]-->`);
      }
      $$payload.out.push(`<!--]-->`);
    }
    $$payload.out.push(`<!--]-->`);
  } else {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<div class="p-4 svelte-1j56lyv">`);
    {
      $$payload.out.push("<!--[!-->");
      {
        $$payload.out.push("<!--[!-->");
        {
          $$payload.out.push("<!--[!-->");
          {
            $$payload.out.push("<!--[!-->");
            $$payload.out.push(`<button${attr("type", formButton ? "submit" : "button")}${attr_class(clsx(buttonClass), "svelte-1j56lyv")} data-module="govuk-button">${escape_html(textContent)}</button>`);
          }
          $$payload.out.push(`<!--]-->`);
        }
        $$payload.out.push(`<!--]-->`);
      }
      $$payload.out.push(`<!--]-->`);
    }
    $$payload.out.push(`<!--]--></div>`);
  }
  $$payload.out.push(`<!--]-->`);
}
function _page($$payload) {
  $$payload.out.push(`<div class="password-submission-container svelte-11l1rsu"><h1 class="govuk-heading-l pt-4">Markdown writing tool</h1> <form method="POST"><h4 class="govuk-label-wrapper"><label class="govuk-label govuk-label--s" for="event-name">Enter password:</label></h4> <input name="password" class="govuk-input svelte-11l1rsu" type="password"/> `);
  Button($$payload, { textContent: "Submit" });
  $$payload.out.push(`<!----></form></div>`);
}

export { _page as default };
//# sourceMappingURL=_page.svelte-Daeot-6a.js.map
