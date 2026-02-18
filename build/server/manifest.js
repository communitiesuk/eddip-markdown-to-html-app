const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["assets/images/england-map-graphic.svg","assets/images/govuk-crest.svg","assets/images/social-image.png","css/fonts.css","css/govuk-additional.css","css/govuk-frontend.min.css","css/govuk-frontend.min.css.map","css/moduk.css","css/moj-frontend.min copy.css","css/moj-frontend.min.css","css/moj-frontend.min.css.map","css/utilities.css","fonts/bold-affa96571d-v2.woff","fonts/bold-b542beb274-v2.woff2","fonts/light-94a07e06a1-v2.woff2","fonts/light-f591b13f7d-v2.woff","icons/favicon.ico","icons/favicon.svg","icons/ons-icons-chevron-small.svg","robots.txt","sitemap.xml","service-worker.js"]),
	mimeTypes: {".svg":"image/svg+xml",".png":"image/png",".css":"text/css",".map":"application/json",".woff":"font/woff",".woff2":"font/woff2",".txt":"text/plain",".xml":"text/xml"},
	_: {
		client: {start:"_app/immutable/entry/start.D5aPNtzX.js",app:"_app/immutable/entry/app.C4PYgfuD.js",imports:["_app/immutable/entry/start.D5aPNtzX.js","_app/immutable/chunks/DsKbwHQU.js","_app/immutable/chunks/DQO6BO5F.js","_app/immutable/chunks/DVcwONxO.js","_app/immutable/entry/app.C4PYgfuD.js","_app/immutable/chunks/DVcwONxO.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/DQO6BO5F.js","_app/immutable/chunks/BMlxjyvC.js","_app/immutable/chunks/CxJQ_rSN.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./chunks/0-CiID0Mzi.js')),
			__memo(() => import('./chunks/1-C_hL-ytw.js')),
			__memo(() => import('./chunks/2-BLoW7LGf.js')),
			__memo(() => import('./chunks/3-X7mMSLne.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

const prerendered = new Set([]);

const base = "";

export { base, manifest, prerendered };
//# sourceMappingURL=manifest.js.map
