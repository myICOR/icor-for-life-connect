/*
 * ICOR Connect: the Obsidian plugin for ICOR for Life.
 *
 * What it does:
 *   1. Adds a myICOR button at the bottom of the folder tree (file explorer).
 *   2. The button opens an INKLINE-styled dashboard view.
 *   3. The dashboard talks to the official myICOR MCP server at
 *      https://app.myicor.com/api/mcp using OAuth 2.1 + PKCE. If the vault is
 *      not yet connected, the plugin opens the browser for login/consent and
 *      receives the callback on a temporary local loopback server.
 *   4. On successful connect it also registers the myICOR MCP server in the
 *      vault-root .mcp.json, so Claude sessions running inside this scaffold
 *      gain myICOR context (search, lessons, resources) via the same server.
 *
 * Security invariants (scaffold hard rule 9):
 *   - Tokens live ONLY in the selected backend: Obsidian's keychain
 *     (app.secretStorage, per device, outside the vault) or an env file in
 *     the vault. data.json keeps scope and expiry, never a token, and both
 *     data.json and the env file are forced into .gitignore before a token
 *     can ever be saved. See "Where the keys live" below.
 *   - .mcp.json receives the server URL only, never a token. Claude runs its
 *     own OAuth for that connection.
 *   - No secret is ever written into notes, session logs, a Notice, or
 *     console output, not even masked.
 *
 * Where the code lives (1.7.1): plain JavaScript modules in src/, bundled
 * into main.js by esbuild.config.mjs with the ICOR kit in front (npm run
 * build; npm run gate checks main.js is what src/ builds). The sign-in in
 * src/sign-in.js and src/plugin.js, where the keys live in src/secrets.js,
 * the Home's model in src/home-model.js, the folders and their colours in
 * src/folders.js, the settings tab in src/settings-tab.js, the views in
 * src/views/.
 */

import './host.js';
import './constants.js';
import { MARK_VIEWBOX, MARK_PATH, MARK_WEIGHT, MARK_SVG } from './mark.js';
import { navItemFor, PAGES, pageFor } from './nav.js';
import { outerUnread, outerLinked } from './ui-bits.js';
import { PLACE_MARK_SVG } from './place-marks.js';
import {
  JOURNEY_SLUGS, HOME_PLACES, courseSlugOf, courseProgress, buildProgress, byUs, newestFromUs, nextCourse,
  homeModel, JOURNEY_STAGES, CONNECT_API_VERSION, journeyModel,
} from './home-model.js';
import {
  STAGES, ROLES, FOLDERS, BUILTIN_FOLDERS, paletteOf, schemaStageOf, typeColour, folderColour, colourVars,
  applySchemaStages, schemaFolderPaths, nameOf, applySchemaFolders, folderKicker, findFolder, folderFor,
} from './folders.js';
import { b64url, makePkce, escapeHtml, callbackHtml } from './sign-in.js';
import {
  SECRET_ID_PREFIX, SECRET_FIELDS, SECRETS_BACKENDS, DEFAULT_ENV_FILE_PATH, LEGACY_ENV_FILE_PATH, BACKEND_LABELS,
  secretStorageUsable, defaultSecretsBackend, effectiveSecretsBackend, normalizeEnvFilePath, adoptEnvFilePath,
  legacyEnvFileFor, parseEnvFile, upsertEnvLine, splitPlaintextTokens, persistableData, KeychainBackend,
  EnvFileBackend, secretStatusText,
} from './secrets.js';
import { MyicorConnectPlugin } from './plugin.js';
import {
  CONNECT_COPY, accountStatus, agoText, accountFrom, MyicorConnectSettingTab, reflectionsSub, tokenStatus,
  plainError,
} from './settings-tab.js';
import { DashboardView } from './views/dashboard-view.js';
import { RoomDashboardView } from './views/room-view.js';

module.exports = MyicorConnectPlugin;
/* The pure secrets layer, exported for test/secrets.test.mjs. */
Object.assign(module.exports, {
  /* The myICOR row in the App navigation (1.5.0), for the tests. */
  navItemFor,
  SECRET_ID_PREFIX, SECRET_FIELDS, SECRETS_BACKENDS, DEFAULT_ENV_FILE_PATH, LEGACY_ENV_FILE_PATH, BACKEND_LABELS,
  adoptEnvFilePath, legacyEnvFileFor,
  secretStorageUsable, defaultSecretsBackend, effectiveSecretsBackend,
  parseEnvFile, upsertEnvLine, normalizeEnvFilePath, splitPlaintextTokens, persistableData,
  KeychainBackend, EnvFileBackend, secretStatusText, MyicorConnectSettingTab,
  /* The settings page's words and its pure parts, for test/settings-tab.test.mjs. */
  CONNECT_COPY, accountStatus, accountFrom, agoText, reflectionsSub, tokenStatus, plainError,
  /* The dashboard view and its pages. */
  DashboardView, PAGES, pageFor,
  /* The sign-in helpers, exported for test/sign-in.test.mjs. */
  makePkce, b64url, escapeHtml, callbackHtml,
  /* The Home's model, exported for test/home.test.mjs. */
  HOME_PLACES, JOURNEY_SLUGS, JOURNEY_STAGES, journeyModel, CONNECT_API_VERSION, courseSlugOf, courseProgress, buildProgress, byUs, newestFromUs, nextCourse, homeModel, PLACE_MARK_SVG,
  MARK_PATH, MARK_VIEWBOX, MARK_WEIGHT, MARK_SVG,
  /* The stages, the folder table and the Outer World's two field readers,
     exported for test/folders.test.mjs. */
  STAGES, FOLDERS, folderFor, folderKicker, outerUnread, outerLinked,
  /* The colours from the schema, exported for test/colours.test.mjs. */
  paletteOf, schemaStageOf, typeColour, folderColour, colourVars, applySchemaStages,
  schemaFolderPaths, applySchemaFolders, nameOf, findFolder, BUILTIN_FOLDERS, ROLES,
  /* The ICOR kit this copy of Connect carries, for the tests. */
  IcorKit,
  /* The folder views, exported for test/scratchpad-capture-count.test.mjs. */
  RoomDashboardView,
});
