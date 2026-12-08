const BASE_URL = 'https://app.myicor.com';
/* The public landing page, which is NOT the member app: the banner is the one
   place this plugin points at myicor.com rather than app.myicor.com, because
   the person clicking a picture in their sidebar is not asking to be dropped
   into a dashboard. */
const SITE_URL = 'https://myicor.com';
const MCP_URL = BASE_URL + '/api/mcp';
const AUTHORIZE_URL = BASE_URL + '/mcp/authorize';
const TOKEN_URL = BASE_URL + '/api/oauth/token';
const REGISTER_URL = BASE_URL + '/api/oauth/register';
const OAUTH_SCOPE = 'mcp:read mcp:tools mcp:progress mcp:inner-circle';
const VIEW_TYPE = 'myicor-dashboard';
const AUTH_TIMEOUT_MS = 5 * 60 * 1000;
/* Where synced reflections land. The folder part is resolved at write time
 * from the folders the vault really has (see `reflectionsDir`: `04 Notes` in
 * the Workbench layout, else the Inner World of an older vault, `02 Inner
 * World` or `04 Inner World`), because this is a path the plugin CREATES: a
 * literal that no longer matches would not fail, it would quietly build a
 * second folder beside the real one. */
const REFLECTIONS_FOLDER = 'notes';
const REFLECTIONS_SUBDIR = 'ICOR Journey Notes';
/* The two vault commands' names (I3: never the same name as another command in the palette). */
/* The vault's schema, its folders, stages and colours, and the daily notes folder: read through the ICOR kit
 * (IcorKit, above, copied from ICOR Objects by its kit/sync.mjs), never here. */

export {
  BASE_URL, SITE_URL, MCP_URL, AUTHORIZE_URL, TOKEN_URL, REGISTER_URL, OAUTH_SCOPE, VIEW_TYPE, AUTH_TIMEOUT_MS,
  REFLECTIONS_FOLDER, REFLECTIONS_SUBDIR,
};
