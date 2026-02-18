import { b as private_env, r as redirect } from './shared-server-DuF6th4n.js';

const actions = {
  default: async ({ request, cookies }) => {
    console.log("LOGIN ACTION HIT");
    const data = await request.formData();
    const password = data.get("password");
    console.log(password);
    console.log(password === private_env.APP_PASSWORD);
    if (password === private_env.APP_PASSWORD) {
      cookies.set("auth", "true", { path: "/" });
      throw redirect(303, "/");
    }
    return { error: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions
});

const index = 3;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Daeot-6a.js')).default;
const server_id = "src/routes/login/+page.server.ts";
const imports = ["_app/immutable/nodes/3.DCaRULvN.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/Czrmmf0b.js","_app/immutable/chunks/DVcwONxO.js","_app/immutable/chunks/2jyCjLoa.js","_app/immutable/chunks/BMlxjyvC.js"];
const stylesheets = ["_app/immutable/assets/Button.oizesDqS.css","_app/immutable/assets/3.ByrSu5_5.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=3-X7mMSLne.js.map
