import { r as redirect } from './shared-server-DuF6th4n.js';

async function handle({ event, resolve }) {
  const auth = event.cookies.get("auth");
  if (!auth && !event.url.pathname.startsWith("/login")) {
    throw redirect(303, "/login");
  }
  return resolve(event);
}

export { handle };
//# sourceMappingURL=hooks.server-D8NswDwx.js.map
