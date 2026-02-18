const load = ({ url }) => {
  let mdTypesURL = url.searchParams.get("md-types");
  let allowedMarkdownTypes = mdTypesURL ? mdTypesURL.split(",").map((s) => decodeURIComponent(s)).filter(Boolean) : null;
  return {
    allowedMarkdownTypes
  };
};

var _page_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 2;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DyMywppi.js')).default;
const universal_id = "src/routes/+page.ts";
const imports = ["_app/immutable/nodes/2.06R-3kgL.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/DVcwONxO.js","_app/immutable/chunks/BMlxjyvC.js","_app/immutable/chunks/DQO6BO5F.js","_app/immutable/chunks/2jyCjLoa.js","_app/immutable/chunks/Czrmmf0b.js","_app/immutable/chunks/CEcmL2_I.js","_app/immutable/chunks/DsKbwHQU.js","_app/immutable/chunks/CxJQ_rSN.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _page_ts as universal, universal_id };
//# sourceMappingURL=2-BLoW7LGf.js.map
