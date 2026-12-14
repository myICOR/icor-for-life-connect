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

'use strict';

/* ICOR kit: BEGIN. Written by node kit/sync.mjs from ICOR Objects; never edit between BEGIN and END: change kit/ in ICOR Objects, then sync. */
/* ICOR kit 1.15.0, copied from icor-for-life-objects/kit by kit/sync.mjs. Do not edit this copy: change kit/ in ICOR Objects, then sync. */
/* ICOR kit 1.15.0, plain JavaScript (ES2022), built from kit/index.ts by kit/build.mjs. Defines `var IcorKit` and nothing else. */
"use strict";
var IcorKit = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // kit/index.ts
  var index_exports = {};
  __export(index_exports, {
    AUTO_OPEN_KEY: () => AUTO_OPEN_KEY,
    AVATAR_EXTENSIONS: () => AVATAR_EXTENSIONS,
    AVATAR_SHAPES: () => AVATAR_SHAPES,
    BACKUP_ROOT: () => BACKUP_ROOT,
    BADGE_EDGE: () => BADGE_EDGE,
    BADGE_FALLBACK_ICON: () => BADGE_FALLBACK_ICON,
    BADGE_FILL: () => BADGE_FILL,
    BADGE_SIZES: () => BADGE_SIZES,
    BADGE_STATES: () => BADGE_STATES,
    CLAIM_ORDER: () => CLAIM_ORDER,
    CLICKABLE: () => CLICKABLE,
    CLICK_CARRY_MS: () => CLICK_CARRY_MS,
    CONNECT_FIELDS: () => CONNECT_FIELDS,
    CONNECT_STATES: () => CONNECT_STATES,
    CONTEXT_API: () => CONTEXT_API,
    CONTEXT_CLAIM_ORDER: () => CONTEXT_CLAIM_ORDER,
    CONTEXT_DAY_PART: () => CONTEXT_DAY_PART,
    CONTEXT_ICON: () => CONTEXT_ICON,
    CONTEXT_VIEW_TYPE: () => CONTEXT_VIEW_TYPE,
    DAILY_TYPE: () => DAILY_TYPE,
    DAY_PART: () => DAY_PART,
    DEFAULT_ENV_FILE: () => DEFAULT_ENV_FILE,
    DEFAULT_PALETTE: () => DEFAULT_PALETTE,
    EMPTY_WORDS: () => EMPTY_WORDS,
    FRESH_MAX_AGE: () => FRESH_MAX_AGE,
    FollowGate: () => FollowGate,
    GUARD_KEY: () => GUARD_KEY,
    GUARD_OWN_KEY: () => GUARD_OWN_KEY,
    HINTS_MAX: () => HINTS_MAX,
    IMAGE_FIELD: () => IMAGE_FIELD,
    KEYCHAIN_NAME: () => KEYCHAIN_NAME,
    KEYS_EVENT: () => KEYS_EVENT,
    KEYS_INFO: () => KEYS_INFO,
    LEGACY_FOLDERS: () => LEGACY_FOLDERS,
    MOST_USED_FALLBACK: () => MOST_USED_FALLBACK,
    MUST_CONNECT: () => MUST_CONNECT,
    NAV_CHANGED: () => NAV_CHANGED,
    NAV_KIND: () => NAV_KIND,
    NAV_SESSIONS_SHOWN: () => NAV_SESSIONS_SHOWN,
    NAV_VIEW_TYPE: () => NAV_VIEW_TYPE,
    PAPER_PALETTE: () => PAPER_PALETTE,
    PART_TITLES: () => PART_TITLES,
    PRESS_HOLD_MS: () => PRESS_HOLD_MS,
    PressHold: () => PressHold,
    RefreshQueue: () => RefreshQueue,
    SCHEMA_PATH: () => SCHEMA_PATH,
    SEARCH_TAB_CLASS: () => SEARCH_TAB_CLASS,
    SETTINGS_JARGON: () => SETTINGS_JARGON,
    SIDE_PARTS: () => SIDE_PARTS,
    STATUS_LABELS: () => STATUS_LABELS,
    STATUS_SHAPES: () => STATUS_SHAPES,
    SUITE_FILE: () => SUITE_FILE,
    WORK_STATES: () => WORK_STATES,
    advanced: () => advanced,
    advancedKey: () => advancedKey,
    appNavOpen: () => appNavOpen,
    autoOpenFrom: () => autoOpenFrom,
    avatarFile: () => avatarFile,
    avatarRadius: () => avatarRadius,
    avatarShapeIn: () => avatarShapeIn,
    avatarSrc: () => avatarSrc,
    backupPathFor: () => backupPathFor,
    banner: () => banner,
    barFor: () => barFor,
    chordCaps: () => chordCaps,
    chordOf: () => chordOf,
    claimWinner: () => claimWinner,
    clickKeyOf: () => clickKeyOf,
    closedDefaults: () => closedDefaults,
    compareVersions: () => compareVersions,
    confirmInPlace: () => confirmInPlace,
    connectBlock: () => connectBlock,
    contextApiOk: () => contextApiOk,
    contextAutoOpen: () => contextAutoOpen,
    contextEnter: () => contextEnter,
    contextHost: () => contextHost,
    contextHostWith: () => contextHostWith,
    contextPart: () => contextPart,
    contextPartWith: () => contextPartWith,
    contextRegistry: () => contextRegistry,
    contextSettingRow: () => contextSettingRow,
    coreDailyFolder: () => coreDailyFolder,
    coreDailyFormat: () => coreDailyFormat,
    crc32: () => crc32,
    dailyDateOfWith: () => dailyDateOfWith,
    dailyFolder: () => dailyFolder,
    dailyFolderIn: () => dailyFolderIn,
    dailySide: () => dailySide,
    dailySideWith: () => dailySideWith,
    datedName: () => datedName,
    dayPicker: () => dayPicker,
    defaultKeyStore: () => defaultKeyStore,
    defaultSchema: () => defaultSchema,
    docOf: () => docOf,
    drawIcon: () => drawIcon,
    duplicateSettingKeys: () => duplicateSettingKeys,
    empty: () => empty,
    emptyWords: () => emptyWords,
    foldOpen: () => foldOpen,
    folderChips: () => folderChips,
    folderIn: () => folderIn,
    folderOf: () => folderOf,
    folderPicker: () => folderPicker,
    folderVariants: () => folderVariants,
    freshHints: () => freshHints,
    freshNotes: () => freshNotes,
    freshPrune: () => freshPrune,
    frontPart: () => frontPart,
    group: () => group,
    guardDecision: () => guardDecision,
    guardHeading: () => guardHeading,
    hashText: () => hashText,
    header: () => header,
    hintsFor: () => hintsFor,
    hintsOf: () => hintsOf,
    hotkeyField: () => hotkeyField,
    iconIn: () => iconIn,
    imageLinkOf: () => imageLinkOf,
    info: () => info,
    isDailyName: () => isDailyName,
    isTemplatePath: () => isTemplatePath,
    isTemporaryName: () => isTemporaryName,
    isUntouched: () => isUntouched,
    jargonIn: () => jargonIn,
    keyHints: () => keyHints,
    keyStoreFrom: () => keyStoreFrom,
    keyStoreText: () => keyStoreText,
    keyTable: () => keyTable,
    keychainUsable: () => keychainUsable,
    keysRow: () => keysRow,
    kitDebug: () => kitDebug,
    kitFor: () => kitFor,
    kitGroup: () => kitGroup,
    kitHome: () => kitHome,
    kitMenu: () => kitMenu,
    kitNote: () => kitNote,
    kitObsidian: () => kitObsidian,
    kitQuiet: () => kitQuiet,
    kitRow: () => kitRow,
    kitSkeleton: () => kitSkeleton,
    kitStatus: () => kitStatus,
    kitToast: () => kitToast,
    kitUndo: () => kitUndo,
    kitVersion: () => kitVersion,
    landingRow: () => landingRow,
    link: () => link,
    list: () => list,
    loadSchema: () => loadSchema,
    localDay: () => localDay,
    madeEventsAfter: () => madeEventsAfter,
    mainWin: () => mainWin,
    matchClickKey: () => matchClickKey,
    mostUsedTypes: () => mostUsedTypes,
    nameSleepingTabs: () => nameSleepingTabs,
    navChanged: () => navChanged,
    navChildOk: () => navChildOk,
    navItemOf: () => navItemOf,
    navItemOk: () => navItemOk,
    navMarkerSession: () => navMarkerSession,
    navSessionMatches: () => navSessionMatches,
    navSessionOf: () => navSessionOf,
    navSessionOk: () => navSessionOk,
    navSessionsOrdered: () => navSessionsOrdered,
    navSessionsShown: () => navSessionsShown,
    navStateOfAll: () => navStateOfAll,
    newEl: () => newEl,
    newerKit: () => newerKit,
    nounOfTemporary: () => nounOfTemporary,
    nudgeOf: () => nudgeOf,
    numberField: () => numberField,
    numberIn: () => numberIn,
    objectAvatar: () => objectAvatar,
    obsidianTabButton: () => obsidianTabButton,
    onKeyStoreChange: () => onKeyStoreChange,
    onSchemaChange: () => onSchemaChange,
    openDecision: () => openDecision,
    openObsidianTab: () => openObsidianTab,
    openSettings: () => openSettings,
    optionalNow: () => optionalNow,
    outranks: () => outranks,
    ownBackupPath: () => ownBackupPath,
    ownData: () => ownData,
    paletteIn: () => paletteIn,
    parseSchema: () => parseSchema,
    parseTime: () => parseTime,
    partsFor: () => partsFor,
    pendingChanges: () => pendingChanges,
    pickFolder: () => pickFolder,
    quickFieldsOf: () => quickFieldsOf,
    rangeText: () => rangeText,
    readKeyStore: () => readKeyStore,
    readState: () => readState,
    registerHeaderHook: () => registerHeaderHook,
    releaseNotesUrl: () => releaseNotesUrl,
    safeName: () => safeName,
    safeVaultPath: () => safeVaultPath,
    sameFollow: () => sameFollow,
    schemaOf: () => schemaOf,
    schemaSource: () => schemaSource,
    searchDefinition: () => searchDefinition,
    searchRowsOnce: () => searchRowsOnce,
    searchableSettings: () => searchableSettings,
    secretField: () => secretField,
    segFits: () => segFits,
    segKeyTip: () => segKeyTip,
    segStep: () => segStep,
    segmentStep: () => segmentStep,
    segmented: () => segmented,
    segmentedControl: () => segmentedControl,
    select: () => select,
    setContextAutoOpen: () => setContextAutoOpen,
    setHints: () => setHints,
    setRow: () => setRow,
    settingKey: () => settingKey,
    settingsPage: () => settingsPage,
    sideGroup: () => sideGroup,
    sideMenu: () => sideMenu,
    sideNote: () => sideNote,
    sideRow: () => sideRow,
    sideSkeleton: () => sideSkeleton,
    sideToast: () => sideToast,
    sideUndo: () => sideUndo,
    slugify: () => slugify,
    stageIn: () => stageIn,
    stageOfFolder: () => stageOfFolder,
    statusGlyph: () => statusGlyph,
    stepIndex: () => stepIndex,
    subjectName: () => subjectName,
    takenName: () => takenName,
    timeRange: () => timeRange,
    tip: () => tip,
    tipPlace: () => tipPlace,
    todayKey: () => todayKey,
    toggleRow: () => toggleRow,
    typeBadge: () => typeBadge,
    typeBadgeLook: () => typeBadgeLook,
    typeColor: () => typeColor,
    typeColorIn: () => typeColorIn,
    typeOf: () => typeOf,
    untitledDated: () => untitledDated,
    untitledName: () => untitledName,
    unzipStore: () => unzipStore,
    updateGuard: () => updateGuard,
    useObsidian: () => useObsidian,
    vaultFolders: () => vaultFolders,
    versionKey: () => versionKey,
    viewKindOf: () => viewKindOf,
    watchSchema: () => watchSchema,
    winOf: () => winOf,
    withRecord: () => withRecord,
    workStateOf: () => workStateOf,
    writeKeyStore: () => writeKeyStore,
    zipStore: () => zipStore
  });

  // kit/default-schema.ts
  var DEFAULT_SCHEMA = {
    "$comment": "The structure of an ICOR for Life folder: every type of note, where it lives, its fields, the values a field allows and which types its links point to. Plugins, scripts, skills and any AI read this one file. Change the structure here first. Colours: a type's `color` names a key of `palette`; a folder wears its stage's colour, and a type's own folder (its `folder`) wears its type's colour. A type's `labels` gives the words shown for a field's values (a project's `status: active` reads Started); `optional_when` names a required field a note may leave empty while another field has one of the listed values (a draft project may have no goal yet). A type's `quick` lists the fields shown while writing, two or three at most: the properties ICOR Objects offers on an object made inline in a note, the rest stay in the Properties panel. `shared` names the fields any type may carry without listing them: `from` links to the note an object was made in (a line of a daily note turned into an object), written by ICOR Objects, never required. A person's or company's `image` links to a picture in 10 Files/Images (their photo, a logo): ICOR Objects and the other plugins show it as the note's avatar wherever its type's icon would be (round for a person, a rounded square for a company); without one they show the type's icon.",
    "schema": 1,
    "common": [
      "type",
      "created",
      "tags"
    ],
    "shared": [
      "from"
    ],
    "folders": {
      "00 Inbox": "scans (Scanner Inbox/) and anything not yet sorted",
      "01 Daily Notes": "your raw writing: one note a day and quick scratch notes; never edited by an AI",
      "02 Journal": "your journal entries, by date",
      "03 My Life": "the map of your life: Key Elements, Goals, Projects, Topics, Habits",
      "04 Notes": "your knowledge: ideas, outlines, drafts, documents, meetings, highlights",
      "05 Contacts": "people and companies",
      "06 Sources": "what others made: one source note per book, article, video, podcast, post or paper, with your highlights",
      "07 Planner": "tasks synced from your task apps by the Planner plugin",
      "08 Workbench": "work in progress: one dated folder per piece of work, anything goes inside; finished work moves to Done/",
      "09 AI": "your AI's own folder: how it works here (Skills/), what it learned (Memory.md), what it did (Log/), the weekly reviews (Reviews/), your bots (Bots/) and every conversation (Conversations/)",
      "10 Files": "files only (Images/, Videos/, Audio/, Documents/, by extension as `files` says), embedded from notes",
      "11 Databases": "Objects.base (every object, a view per type), and data too large or row-shaped for notes; no notes"
    },
    "files": {
      "$comment": "Where a file goes inside 10 Files, by its extension. An AI, the guard (_System/Tools/guard-paths.py) and the ICOR Objects plugin all follow this map; a file whose extension is not here goes to 00 Inbox.",
      "Images": {
        "what": "pictures, screenshots, photos, drawings",
        "extensions": [
          "png",
          "jpg",
          "jpeg",
          "gif",
          "webp",
          "heic",
          "heif",
          "avif",
          "svg",
          "bmp",
          "tif",
          "tiff"
        ]
      },
      "Videos": {
        "what": "screen recordings, clips you filmed, recordings of calls and talks",
        "extensions": [
          "mp4",
          "mov",
          "m4v",
          "webm",
          "mkv",
          "avi"
        ]
      },
      "Audio": {
        "what": "voice memos, recordings, sounds",
        "extensions": [
          "mp3",
          "m4a",
          "wav",
          "aac",
          "flac",
          "ogg",
          "opus",
          "aif",
          "aiff",
          "caf"
        ]
      },
      "Documents": {
        "what": "PDFs, office files, e-books, spreadsheets you keep",
        "extensions": [
          "pdf",
          "doc",
          "docx",
          "xls",
          "xlsx",
          "ppt",
          "pptx",
          "odt",
          "ods",
          "odp",
          "rtf",
          "pages",
          "numbers",
          "key",
          "epub",
          "txt",
          "csv"
        ]
      }
    },
    "stages": {
      "input": {
        "label": "Input",
        "color": "#5271FC",
        "folders": [
          "00 Inbox",
          "01 Daily Notes",
          "02 Journal"
        ]
      },
      "control": {
        "label": "Control",
        "color": "#52F49A",
        "folders": [
          "03 My Life",
          "04 Notes",
          "05 Contacts",
          "06 Sources",
          "10 Files",
          "11 Databases"
        ]
      },
      "output": {
        "label": "Output",
        "color": "#FD63FF",
        "folders": [
          "07 Planner",
          "08 Workbench"
        ]
      },
      "refine": {
        "label": "Refine",
        "color": "#F8A73E",
        "folders": [
          "09 AI"
        ],
        "about": "09 AI: what your AI did (Log), what it learned (Memory.md) and the weekly reviews (Reviews); the plugins (ICOR Agents, Connect, Focus) refine too"
      }
    },
    "palette": {
      "input": "#5271FC",
      "control": "#52F49A",
      "output": "#FD63FF",
      "refine": "#F8A73E",
      "teams": "#8863F3"
    },
    "my_life": [
      "key-element",
      "goal",
      "project",
      "topic",
      "habit"
    ],
    "worlds": {
      "inner": "04 Notes",
      "outer": "06 Sources"
    },
    "types": {
      "capture": {
        "label": "Capture",
        "description": "Older clips from the Outer World inbox, before sources had their own room.",
        "folder": "00 Inbox/Outer World",
        "template": null,
        "icon": "inbox",
        "color": "input",
        "owner": "you",
        "required": [
          "captured",
          "source_url"
        ],
        "fields": [
          "author",
          "captured",
          "created",
          "my_thought",
          "processed",
          "processed_into",
          "processed_summary",
          "published",
          "source_url",
          "tags"
        ],
        "values": {},
        "links": {}
      },
      "company": {
        "label": "Company",
        "description": "One company or organisation.",
        "folder": "05 Contacts/Companies",
        "template": "company.md",
        "icon": "building-2",
        "color": "control",
        "owner": "you",
        "required": [
          "name"
        ],
        "fields": [
          "created",
          "industry",
          "name",
          "image",
          "people",
          "tags",
          "website",
          "location"
        ],
        "quick": [
          "people",
          "industry"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          }
        }
      },
      "document": {
        "label": "Document",
        "description": "A note with a file attached (a contract, an invoice, an ID); the file lives in 10 Files/Documents.",
        "folder": "04 Notes",
        "template": "document.md",
        "icon": "file-badge",
        "color": "control",
        "owner": "you",
        "required": [
          "doc_type",
          "source_file"
        ],
        "fields": [
          "amount",
          "companies",
          "created",
          "currency",
          "doc_type",
          "expiry_date",
          "issued_on",
          "key_elements",
          "people",
          "preview_image",
          "processed",
          "processed_into",
          "processed_summary",
          "projects",
          "source_file",
          "tags",
          "topics"
        ],
        "quick": [
          "doc_type",
          "people",
          "projects"
        ],
        "values": {
          "doc_type": [
            "contract",
            "invoice",
            "receipt",
            "id",
            "certificate",
            "statement",
            "letter",
            "manual",
            "other",
            "report"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "video": {
        "label": "Video",
        "description": "A video you keep: a screen recording, a clip you filmed, a recording of a call or a talk. The file lives in 10 Files/Videos; this note says what it is, when it was recorded and who and what it is about, and links to the file in source_file. A video someone else published (a YouTube video, a course lesson) is a source in 06 Sources instead.",
        "folder": "04 Notes/Videos",
        "template": "video.md",
        "icon": "film",
        "color": "control",
        "owner": "you",
        "required": [
          "video_type",
          "source_file"
        ],
        "fields": [
          "created",
          "video_type",
          "source_file",
          "recorded_on",
          "duration",
          "preview_image",
          "people",
          "companies",
          "projects",
          "key_elements",
          "topics",
          "tags"
        ],
        "quick": [
          "video_type",
          "people",
          "projects"
        ],
        "values": {
          "video_type": [
            "screen-recording",
            "clip",
            "call",
            "talk",
            "tutorial",
            "other"
          ]
        },
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        }
      },
      "artifact": {
        "label": "Artifact",
        "description": "A page a bot made on request: a dashboard, a small website, a mockup, an explainer or a chart. One self-contained page (CSS and JavaScript inline, nothing from the web) in a folder with its note; the note says what it is for and links to what it serves. It opens in the system browser. Only the pieces worth keeping are filed here; a throwaway mockup stays in the Workbench.",
        "folder": "04 Notes/Artifacts",
        "template": "artifact.md",
        "icon": "app-window",
        "color": "control",
        "owner": "ai",
        "required": [
          "artifact_type",
          "entry"
        ],
        "fields": [
          "created",
          "artifact_type",
          "entry",
          "made_by",
          "version",
          "status",
          "projects",
          "key_elements",
          "topics",
          "preview_image",
          "tags"
        ],
        "values": {
          "artifact_type": [
            "dashboard",
            "website",
            "mockup",
            "explainer",
            "chart",
            "other"
          ],
          "status": [
            "draft",
            "final",
            "retired"
          ]
        },
        "links": {
          "made_by": {
            "to": "bot",
            "many": false
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        },
        "path": "<Title>/<Title>.md"
      },
      "handwriting": {
        "label": "Handwritten note",
        "description": "Something you wrote or drew by hand in ICOR Handwriting: a notebook page or a canvas. It lands in 00 Inbox and waits to be processed, by hand or by your AI (the text goes under ## AI Expansion, your strokes stay as they are), then it is linked as context or archived here. The strokes are an SVG in 10 Files/Images/Handwriting.",
        "folder": "04 Notes/Handwriting",
        "template": "handwriting.md",
        "icon": "pen-line",
        "color": "input",
        "owner": "you",
        "required": [
          "ink_file",
          "ink_mode"
        ],
        "fields": [
          "created",
          "ink_file",
          "ink_mode",
          "key_elements",
          "paper",
          "paper_size",
          "people",
          "processed",
          "processed_into",
          "processed_summary",
          "projects",
          "tags",
          "topics"
        ],
        "quick": [
          "projects",
          "topics"
        ],
        "values": {
          "ink_mode": [
            "notebook",
            "canvas"
          ],
          "paper": [
            "blank",
            "lines",
            "grid",
            "dots",
            "margin",
            "cornell",
            "isometric",
            "music"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          }
        }
      },
      "goal": {
        "label": "Goal",
        "description": "An outcome you want, anchored in one of your Key Elements and carried by Projects and Habits.",
        "folder": "03 My Life/Goals",
        "template": "goal.md",
        "icon": "target",
        "color": "refine",
        "owner": "you",
        "required": [
          "status"
        ],
        "fields": [
          "created",
          "key_elements",
          "status",
          "tags",
          "target_date"
        ],
        "quick": [
          "key_elements",
          "target_date"
        ],
        "values": {
          "status": [
            "not-achieved",
            "achieved"
          ]
        },
        "links": {
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "habit": {
        "label": "Habit",
        "description": "A recurring rhythm with a cadence that carries your Goals. What you know about it lives here: why it matters, what counts as done, how it is going. Its check-ins are in the note too: the Check-ins table at its end, a row a day, newest first, which the Planner adds to.",
        "folder": "03 My Life/Habits",
        "template": "habit.md",
        "icon": "repeat",
        "color": "output",
        "owner": "you",
        "required": [],
        "fields": [
          "cadence",
          "cadence_days",
          "created",
          "goals",
          "key_elements",
          "month_day",
          "name",
          "started_on",
          "status",
          "tags"
        ],
        "quick": [
          "cadence",
          "goals"
        ],
        "values": {
          "status": [
            "active",
            "paused",
            "abandoned"
          ],
          "cadence": [
            "daily",
            "weekdays",
            "weekly",
            "monthly"
          ],
          "cadence_days": [
            "mon",
            "tue",
            "wed",
            "thu",
            "fri",
            "sat",
            "sun"
          ]
        },
        "links": {
          "goals": {
            "to": "goal",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "icor-reflection": {
        "label": "Icor reflection",
        "description": "",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "control",
        "owner": "plugin",
        "required": [
          "category",
          "myicor_id",
          "reflected_at"
        ],
        "fields": [
          "category",
          "created",
          "myicor_id",
          "pinned",
          "quality_score",
          "reflected_at",
          "synced_at",
          "tags"
        ],
        "values": {},
        "links": {}
      },
      "journal": {
        "label": "Journal",
        "description": "Something that happened or was thought, written on purpose, with a date: interaction, note, thought or milestone.",
        "folder": "02 Journal",
        "template": "journal.md",
        "icon": "book-heart",
        "color": "input",
        "owner": "you",
        "required": [
          "date",
          "journal_type"
        ],
        "fields": [
          "title",
          "created",
          "date",
          "journal_type",
          "key_element",
          "linked_people",
          "linked_projects",
          "linked_topics",
          "mood",
          "pinned",
          "source",
          "tags"
        ],
        "quick": [
          "key_element",
          "linked_people",
          "journal_type"
        ],
        "values": {
          "journal_type": [
            "interaction",
            "note",
            "thought",
            "milestone"
          ],
          "mood": [
            "Great",
            "Good",
            "Okay",
            "Low",
            "Rough"
          ]
        },
        "links": {
          "linked_people": {
            "to": "person",
            "many": true
          },
          "linked_topics": {
            "to": "topic",
            "many": true
          },
          "linked_projects": {
            "to": "project",
            "many": true
          },
          "key_element": {
            "to": "key-element",
            "many": false
          }
        },
        "path": "YYYY/MM/YYYY-MM-DD_<slug>.md",
        "sections": [
          "## Original Text",
          "## AI Expansion"
        ]
      },
      "key-element": {
        "label": "Key Element",
        "description": "A big area of your life (Health, Family, Work, Finances).",
        "folder": "03 My Life/Key Elements",
        "template": "key-element.md",
        "icon": "gem",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "goals",
          "people",
          "tags"
        ],
        "quick": [
          "goals",
          "people"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "goals": {
            "to": "goal",
            "many": true
          }
        }
      },
      "note": {
        "label": "Note",
        "description": "Your knowledge about one subject: an idea, an outline, meeting notes, a draft. What someone else made is a source in 06 Sources.",
        "folder": "04 Notes",
        "template": "note.md",
        "icon": "file-text",
        "color": "control",
        "owner": "you",
        "required": [
          "note_type"
        ],
        "fields": [
          "ai_summary",
          "audio_retained",
          "companies",
          "created",
          "idea_status",
          "key_elements",
          "note_type",
          "people",
          "projects",
          "source_url",
          "tags",
          "topics",
          "transcribed_by",
          "transcript"
        ],
        "quick": [
          "projects",
          "topics"
        ],
        "values": {
          "note_type": [
            "idea",
            "outline",
            "meeting",
            "draft",
            "other"
          ],
          "idea_status": [
            "open",
            "promoted",
            "parked",
            "dropped"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "pdf-highlight": {
        "label": "Pdf highlight",
        "description": "A passage you highlighted in a PDF, written by ICOR PDF Annotation into 04 Notes/Highlights. source_file links to the PDF; document links to the note that holds that PDF: a document in 04 Notes or a source in 06 Sources, whichever has the PDF in its source_file.",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "control",
        "owner": "plugin",
        "required": [
          "anchor",
          "color",
          "created",
          "cssclasses",
          "highlight_id",
          "page",
          "rects",
          "source_file"
        ],
        "fields": [
          "anchor",
          "canvases",
          "color",
          "created",
          "cssclasses",
          "document",
          "highlight_id",
          "image",
          "linked_notes",
          "page",
          "quote",
          "rects",
          "selection",
          "source_file",
          "tags"
        ],
        "values": {
          "anchor": [
            "selection",
            "rect"
          ]
        },
        "links": {}
      },
      "person": {
        "label": "Person",
        "description": "One person you know: their properties (role, relation, email). The story lives in journal entries that link to them.",
        "folder": "05 Contacts/People",
        "template": "person.md",
        "icon": "user",
        "color": "control",
        "owner": "you",
        "required": [
          "name"
        ],
        "fields": [
          "aliases",
          "birthday",
          "companies",
          "created",
          "email",
          "last_contact",
          "name",
          "image",
          "next_action",
          "relation",
          "role",
          "tags",
          "phone",
          "location"
        ],
        "quick": [
          "companies",
          "relation"
        ],
        "values": {
          "relation": [
            "family",
            "partner",
            "friend",
            "colleague",
            "client",
            "member",
            "service-provider",
            "other"
          ]
        },
        "links": {
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "planner-item": {
        "label": "Task",
        "description": "One thing to do, as a note: your own tasks and the ones from your task apps. The Planner plans them on your week, shows each as a task page, and keeps the ones from other apps in step.",
        "folder": null,
        "template": null,
        "icon": "square-check",
        "color": "output",
        "owner": "plugin",
        "required": [
          "external_id",
          "priority",
          "source",
          "status",
          "title"
        ],
        "fields": [
          "created",
          "created_at",
          "done_at",
          "done_here",
          "done_local",
          "due",
          "due_string",
          "duration_minutes",
          "external_id",
          "kind",
          "last_completed_due",
          "linked_note",
          "occurrences",
          "parent_id",
          "planned_day",
          "planned_half",
          "planned_order",
          "priority",
          "recurring",
          "reopen_pending",
          "source",
          "source_status",
          "speedy_block",
          "status",
          "synced_at",
          "tags",
          "title",
          "url",
          "weekly_goal"
        ],
        "values": {
          "status": [
            "open",
            "done"
          ],
          "kind": [
            "task",
            "speedy"
          ]
        },
        "links": {}
      },
      "planner-routine": {
        "label": "Routine",
        "description": "A block of steps you do on set days at a set time, like a morning start. The Planner puts it on your days, ticks its steps and shows each routine as a page with a calendar of how it went.",
        "folder": null,
        "template": null,
        "icon": "list-checks",
        "color": "output",
        "owner": "plugin",
        "required": [
          "active",
          "end",
          "name",
          "routine_type",
          "start",
          "weekdays"
        ],
        "fields": [
          "active",
          "created",
          "created_at",
          "end",
          "name",
          "routine_type",
          "speedies",
          "start",
          "tags",
          "weekdays"
        ],
        "values": {
          "routine_type": [
            "morning",
            "afternoon",
            "evening"
          ],
          "active": [
            "true",
            "false"
          ],
          "speedies": [
            "true",
            "false"
          ]
        },
        "links": {}
      },
      "planner-week": {
        "label": "Planner week",
        "description": "",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "output",
        "owner": "plugin",
        "required": [
          "week"
        ],
        "fields": [
          "created",
          "created_at",
          "tags",
          "week"
        ],
        "values": {},
        "links": {}
      },
      "project": {
        "label": "Project",
        "description": "Work with an end that serves a goal. Every project names its goal; a draft (an idea not started yet) may wait for one.",
        "folder": "03 My Life/Projects",
        "template": "project.md",
        "icon": "folder-kanban",
        "color": "teams",
        "owner": "you",
        "required": [
          "goal",
          "status"
        ],
        "fields": [
          "created",
          "end_date",
          "external_links",
          "focus_rank",
          "goal",
          "key_elements",
          "start_date",
          "status",
          "tags"
        ],
        "quick": [
          "goal",
          "key_elements"
        ],
        "values": {
          "status": [
            "draft",
            "active",
            "paused",
            "done",
            "dropped"
          ]
        },
        "labels": {
          "status": {
            "draft": "Draft",
            "active": "Started",
            "paused": "Paused",
            "done": "Finished",
            "dropped": "Dropped"
          }
        },
        "optional_when": {
          "goal": {
            "status": [
              "draft"
            ]
          }
        },
        "links": {
          "goal": {
            "to": "goal",
            "many": false
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "scratchpad": {
        "label": "Scratchpad",
        "description": "Your raw writing for one day, or a quick scratch note. Never edited or marked by an AI.",
        "folder": "01 Daily Notes",
        "template": null,
        "icon": "notebook-pen",
        "color": "input",
        "owner": "you",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date",
          "processed",
          "processed_into",
          "processed_summary",
          "session_ids",
          "source",
          "tags"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/MM/YYYY-MM-DD.md"
      },
      "topic": {
        "label": "Topic",
        "description": "A subject you follow over time. Up to three are in focus for a quarter (`in_focus`, chosen in the quarterly review).",
        "folder": "03 My Life/Topics",
        "template": "topic.md",
        "icon": "hash",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "in_focus",
          "related_topics",
          "tags"
        ],
        "quick": [
          "related_topics",
          "in_focus"
        ],
        "values": {},
        "links": {
          "related_topics": {
            "to": "topic",
            "many": true
          }
        }
      },
      "source": {
        "label": "Source",
        "description": "Something someone else made: a book, article, video, podcast, post or paper, with your highlights. Synced by the Web Clipper or Readwise, linked to what it serves. When you keep its file (a PDF in 10 Files/Documents), source_file links to it, and the highlights ICOR PDF Annotation makes in that PDF link back to this source.",
        "folder": "06 Sources",
        "template": "source.md",
        "icon": "library",
        "color": "control",
        "owner": "you",
        "required": [
          "source_type"
        ],
        "fields": [
          "author",
          "captured",
          "companies",
          "consumed",
          "created",
          "key_elements",
          "my_thought",
          "people",
          "projects",
          "published",
          "source_file",
          "source_type",
          "source_url",
          "tags",
          "topics"
        ],
        "quick": [
          "source_type",
          "author",
          "topics"
        ],
        "values": {
          "source_type": [
            "book",
            "article",
            "video",
            "podcast",
            "post",
            "paper",
            "other"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "meeting": {
        "label": "Meeting",
        "description": "A meeting: who was there, what was said, decided and left open.",
        "folder": "04 Notes/Meetings",
        "template": "meeting.md",
        "icon": "calendar-clock",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "tags",
          "date",
          "started",
          "ended",
          "platform",
          "people",
          "companies",
          "projects",
          "key_elements",
          "topics"
        ],
        "quick": [
          "people",
          "projects"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        },
        "ask": [
          "date",
          "platform"
        ]
      },
      "log": {
        "label": "AI log",
        "description": "What an AI did in this folder on one day: one entry per change, when, who, where and what. Written by the AI, never edited afterwards.",
        "folder": "09 AI/Log",
        "template": null,
        "icon": "scroll-text",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/MM/YYYY-MM-DD AI log.md"
      },
      "review": {
        "label": "Review",
        "description": "One review, written with the AI. Weekly (skill weekly-review, YYYY/YYYY-Www.md): what happened, what worked, what to refine, and the Weekly Goals for the coming week. Quarterly (skill quarterly-review, YYYY/YYYY-Qn.md, with `quarter` and the `week` it was held in): the goals, the three Topics in focus, and what was retired or promoted.",
        "folder": "09 AI/Reviews",
        "template": null,
        "icon": "refresh-cw",
        "color": "refine",
        "owner": "ai",
        "required": [
          "week"
        ],
        "fields": [
          "created",
          "quarter",
          "week"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/YYYY-Www.md"
      },
      "bot": {
        "label": "Bot",
        "description": "One of your bots: who it is, its face, its voice and its model, with its role in plain words as the body. Its memory is the note beside it; its conversations link to it. Made by the lead bot or ICOR Agents.",
        "folder": "09 AI/Bots",
        "template": null,
        "icon": "bot",
        "color": "refine",
        "owner": "ai",
        "required": [
          "name"
        ],
        "fields": [
          "created",
          "name",
          "description",
          "face",
          "eyes",
          "color",
          "avatar",
          "section",
          "pinned",
          "order",
          "lead",
          "hidden",
          "model",
          "codex_model",
          "gemini_model",
          "tools",
          "skills",
          "voice",
          "voice_id",
          "voice_speed",
          "voice_language",
          "permission",
          "notify"
        ],
        "values": {
          "permission": [
            "ask",
            "edits",
            "plan",
            "full"
          ],
          "notify": [
            "always",
            "need",
            "never"
          ]
        },
        "links": {},
        "path": "<Name>/<Name>.md"
      },
      "conversation": {
        "label": "Conversation",
        "description": "One conversation with the AI: a bot's day (one note a day, linked to the bot) or a saved chat. The bot, the notes it was asked about and the notes it worked on are links. Written by ICOR Agents as the conversation goes.",
        "folder": "09 AI/Conversations",
        "template": null,
        "icon": "messages-square",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date",
          "bot",
          "provider",
          "source",
          "session_ids"
        ],
        "values": {},
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        },
        "path": "YYYY/MM/YYYY-MM-DD <name>.md"
      },
      "bot-journal": {
        "label": "Bot journal",
        "description": "One bot's journal for one day: the insights it wrote down from its own area of work after a conversation went quiet, each linked to the conversation it came from. Written by ICOR Agents; the person's own journal is never written by a bot.",
        "folder": "09 AI/Bots",
        "template": null,
        "icon": "notebook-pen",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date",
          "bot"
        ],
        "fields": [
          "created",
          "date",
          "bot"
        ],
        "values": {},
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        },
        "path": "<Name>/Journal/YYYY-MM-DD <Name> journal.md"
      },
      "ai-routine": {
        "label": "AI routine",
        "description": "A job your AI does again and again, scheduled in ICOR Agents: which bot does it, when, and whether it is on. The steps are the body of the note, in plain words. A routine note without these properties only describes the job and never runs on its own. Not the Planner's routine (planner-routine), which is a block of steps for your day.",
        "folder": "09 AI/Routines",
        "template": null,
        "icon": "calendar-clock",
        "color": "refine",
        "owner": "ai",
        "required": [
          "bot",
          "schedule",
          "enabled"
        ],
        "fields": [
          "created",
          "bot",
          "schedule",
          "enabled",
          "permission"
        ],
        "values": {
          "enabled": [
            "true",
            "false"
          ],
          "permission": [
            "ask",
            "accept-edits"
          ]
        },
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        }
      }
    }
  };

  // kit/settings.ts
  var OB = null;
  function useObsidian(o) {
    OB = o;
  }
  var kitObsidian = () => OB;
  var ob = () => {
    if (!OB) throw new Error("ICOR kit: call useObsidian({ Setting, … }) before drawing a settings page");
    return OB;
  };
  var docOf = (el) => el.doc ?? el.ownerDocument;
  var winOf = (el) => el.win ?? docOf(el).defaultView;
  function newEl(near, tag) {
    const doc = typeof near.createElement === "function" ? near : docOf(near);
    const win = doc.win ?? doc.defaultView;
    return typeof win?.createEl === "function" ? win.createEl(tag) : doc.createElement(tag);
  }
  var QUIET_DEBUG = false;
  function kitDebug(on) {
    QUIET_DEBUG = on;
  }
  function kitQuiet(e) {
    if (QUIET_DEBUG) console.debug("ICOR kit: passed over", e);
  }
  var seq = 0;
  var uid = (what) => `ik-set-${what}-${++seq}`;
  function mk(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var icon = (el, id) => {
    OB?.setIcon?.(el, id);
    return el;
  };
  var drawIcon = icon;
  var btn = (parent, label, kind = "") => {
    const b = mk(parent, "button", ["ik-btn", ...kind.split(" ").filter(Boolean).map((k) => `ik-btn--${k}`)].join(" "), label);
    b.type = "button";
    return b;
  };
  var isSetting = (h) => !!h.controlEl && !!h.settingEl;
  var mountOf = (host) => isSetting(host) ? host.controlEl : host;
  var hide = (el, hidden) => {
    el.hidden = hidden;
  };
  function settingsPage(containerEl, pluginId) {
    containerEl.classList.add("ik-set-tab");
    containerEl.setAttribute("data-ink-plugin", pluginId);
    const page = mk(containerEl, "div", "ik-set");
    page.setAttribute("data-ink-plugin", pluginId);
    return page;
  }
  var HEADER_HOOKS = [];
  function registerHeaderHook(hook) {
    if (!HEADER_HOOKS.includes(hook)) HEADER_HOOKS.push(hook);
  }
  function header(page, o) {
    const head = mk(page, "div", "ik-set-head");
    if (o.icon) {
      const i = icon(mk(head, "div", "ik-set-head__icon"), o.icon);
      i.setAttribute("aria-hidden", "true");
      if (o.place) i.style.setProperty("--place", o.place);
    }
    const main = mk(head, "div", "ik-set-head__main");
    const title = mk(main, "div", "ik-set-head__title", o.title);
    title.setAttribute("role", "heading");
    title.setAttribute("aria-level", "2");
    mk(main, "div", "ik-set-head__lede", o.lede);
    const meta = mk(main, "div", "ik-set-head__meta");
    if (o.version) mk(meta, "span", "ik-set-head__version", o.version);
    for (const l of o.links ?? []) link(meta, { text: l.label, href: l.href });
    if (o.deps?.length) {
      const deps = mk(main, "div", "ik-set-head__deps");
      for (const d of o.deps) {
        const chip = mk(deps, "span", `ik-chip ik-set-dep ${d.on ? "is-on" : "is-off"}`);
        mk(chip, "span", "ik-dot");
        mk(chip, "span", "", `${d.name} · ${d.on ? "on" : "off"}`);
        if (!d.on && d.turnOn) {
          const turn = btn(deps, "Turn on", "ghost sm");
          turn.addEventListener("click", () => {
            void d.turnOn?.();
          });
        }
      }
    }
    const id = page.getAttribute("data-ink-plugin") ?? "";
    for (const hook of HEADER_HOOKS) {
      try {
        hook(page, id);
      } catch (e) {
        console.error(e);
      }
    }
    return head;
  }
  function banner(page, o) {
    const b = mk(page, "div", "ik-set-banner");
    b.setAttribute("role", "status");
    icon(mk(b, "span", "ik-set-banner__icon"), o.icon ?? "alert-triangle").setAttribute("aria-hidden", "true");
    mk(b, "span", "ik-set-banner__text", o.text);
    if (o.action) {
      const a = o.action;
      btn(b, a.label, "sm").addEventListener("click", () => {
        void a.run();
      });
    }
    return b;
  }
  function group(page, o) {
    const el = mk(page, "section", "ik-set-group");
    if (o.id) el.id = o.id;
    const head = mk(el, "div", "ik-set-group__head");
    const title = mk(head, "span", "ik-set-group__title", o.name);
    title.setAttribute("role", "heading");
    title.setAttribute("aria-level", "3");
    if (o.lede) mk(el, "div", "ik-set-group__lede", o.lede);
    const body = mk(el, "div", "ik-set-group__body");
    if (o.info) info(head, { label: o.name, ...typeof o.info === "string" ? { text: o.info } : o.info }, el);
    return { el, head, body };
  }
  function setRow(container, o) {
    const s = new (ob()).Setting(container);
    s.setName(o.name);
    if (o.sub) s.setDesc(o.sub);
    s.settingEl.classList.add("ik-set-row");
    if (!o.sub) s.settingEl.classList.add("ik-set-row--bare");
    if (o.stack) s.settingEl.classList.add("ik-set-row--stack");
    if (o.cls) for (const c of o.cls.split(/\s+/).filter(Boolean)) s.settingEl.classList.add(c);
    if (o.id) s.settingEl.id = o.id;
    s.nameEl.classList.add("ik-set-row__label");
    s.descEl.classList.add("ik-set-row__sub");
    s.controlEl.classList.add("ik-set-row__control");
    if (o.info) {
      const io = typeof o.info === "string" ? { text: o.info } : { ...o.info };
      if (o.link && !io.link) io.link = o.link;
      info(s.nameEl, { label: o.name, ...io }, s.settingEl, s.infoEl);
    }
    return s;
  }
  function toggleRow(container, o) {
    const s = setRow(container, o);
    s.addToggle((t) => {
      t.setValue(o.value);
      t.onChange(o.onChange);
      t.toggleEl.classList.add("ik-toggle");
      t.toggleEl.setAttribute("aria-label", o.name);
      s.nameEl.classList.add("is-toggle-label");
      s.nameEl.addEventListener("click", (ev) => {
        if (!ev.target.closest?.(".ik-set-info, .ik-tip")) t.toggleEl.click();
      });
    });
    return s;
  }
  function tipPlace(o) {
    const gap = o.gap ?? 6;
    const above = o.btn.top - o.tip.height - gap >= o.boundTop;
    const top = above ? o.btn.top - o.host.top - o.tip.height - gap : o.btn.bottom - o.host.top + gap;
    const centre = o.btn.left + o.btn.width / 2 - o.host.left - o.tip.width / 2;
    const left = Math.max(0, Math.min(centre, Math.max(0, o.host.width - o.tip.width)));
    return { side: above ? "above" : "below", top: Math.round(top), left: Math.round(left) };
  }
  var fillTip = (box, o) => {
    const m = /^(.+?[.!?])(\s+[\s\S]*)?$/.exec(o.text.trim());
    mk(box, "span", "ik-tip__lead", m ? m[1] : o.text);
    if (m?.[2]) mk(box, "span", "ik-tip__rest", m[2]);
    if (o.link) {
      const l = link(box, { text: o.linkText ?? "How it works", href: o.link });
      l.classList.add("ik-tip__link");
    }
  };
  function info(after, o, host = after, moreIn) {
    const win = winOf(after);
    const button = mk(after, "button", "ik-set-info");
    button.type = "button";
    icon(button, "info");
    button.setAttribute("aria-label", `About ${o.label.toLowerCase().startsWith("about ") ? o.label.slice(6) : o.label}`);
    const tipId = uid("tip");
    button.setAttribute("aria-describedby", tipId);
    host.classList.add("ik-set-tiphost");
    const tip2 = mk(host, "div", "ik-tip");
    tip2.id = tipId;
    tip2.setAttribute("role", "tooltip");
    fillTip(tip2, o);
    hide(tip2, true);
    let more = null;
    if (moreIn) {
      more = mk(moreIn, "div", "ik-set-row__more");
      more.id = uid("more");
      fillTip(more, o);
      hide(more, true);
      button.setAttribute("aria-controls", more.id);
      button.setAttribute("aria-expanded", "false");
    }
    let openT = null, closeT = null, touch = false;
    const clear = () => {
      if (openT !== null) {
        win.clearTimeout(openT);
        openT = null;
      }
      if (closeT !== null) {
        win.clearTimeout(closeT);
        closeT = null;
      }
    };
    const place = () => {
      const b = button.getBoundingClientRect?.(), h = host.getBoundingClientRect?.(), t = tip2.getBoundingClientRect?.();
      if (!b || !h || !t) return;
      const pane = host.closest?.(".vertical-tab-content, .ik-set");
      const p = tipPlace({ btn: b, host: h, tip: { width: t.width, height: t.height }, boundTop: pane?.getBoundingClientRect?.().top ?? 0 });
      tip2.style.setProperty("--ik-tip-x", `${p.left}px`);
      tip2.style.setProperty("--ik-tip-y", `${p.top}px`);
      tip2.classList.toggle("is-below", p.side === "below");
    };
    const api = {
      button,
      tip: tip2,
      more,
      open() {
        clear();
        if (!tip2.hidden) return;
        hide(tip2, false);
        place();
        tip2.classList.add("is-open");
      },
      close() {
        clear();
        tip2.classList.remove("is-open");
        hide(tip2, true);
      },
      isOpen: () => !tip2.hidden
    };
    const later = (fn, ms) => win.setTimeout(fn, ms);
    const leave = () => {
      if (openT !== null) {
        win.clearTimeout(openT);
        openT = null;
      }
      if (closeT === null && !tip2.hidden) closeT = later(() => api.close(), 120);
    };
    const stay = () => {
      if (closeT !== null) {
        win.clearTimeout(closeT);
        closeT = null;
      }
    };
    button.addEventListener("pointerdown", (ev) => {
      touch = ev.pointerType === "touch" || ev.pointerType === "pen";
    });
    button.addEventListener("pointerenter", (ev) => {
      if (ev.pointerType && ev.pointerType !== "mouse") return;
      stay();
      if (tip2.hidden && openT === null) openT = later(() => {
        openT = null;
        api.open();
      }, 300);
    });
    button.addEventListener("pointerleave", leave);
    tip2.addEventListener("pointerenter", stay);
    tip2.addEventListener("pointerleave", leave);
    button.addEventListener("focus", () => {
      if (!touch && !OB?.Platform?.isMobile) api.open();
    });
    button.addEventListener("blur", (ev) => {
      const to = ev.relatedTarget;
      if (!to || !tip2.contains(to)) api.close();
    });
    tip2.addEventListener("focusout", (ev) => {
      const to = ev.relatedTarget;
      if (to !== button && (!to || !tip2.contains(to))) api.close();
    });
    const esc = (ev) => {
      const k = ev;
      if (k.key !== "Escape") return;
      const wasOpen = !tip2.hidden || (more ? !more.hidden : false);
      api.close();
      if (more && !more.hidden) {
        hide(more, true);
        button.setAttribute("aria-expanded", "false");
      }
      if (wasOpen) {
        k.preventDefault();
        k.stopPropagation();
      }
    };
    button.addEventListener("keydown", esc);
    tip2.addEventListener("keydown", esc);
    button.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if ((touch || OB?.Platform?.isMobile) && more) {
        const open = more.hidden;
        hide(more, !open);
        button.setAttribute("aria-expanded", String(open));
        api.close();
      } else if (tip2.hidden) api.open();
      touch = false;
    });
    return api;
  }
  var tip = (after, o) => info(after, o, after);
  var outside = (href) => /^(https?:|mailto:)/i.test(href);
  function link(host, o) {
    const a = mk(host, "a", "ik-set-link", o.text);
    a.href = o.href;
    if (outside(o.href)) {
      a.target = "_blank";
      a.rel = "noopener";
      mk(a, "span", "ik-set-link__out", "↗").setAttribute("aria-hidden", "true");
    }
    return a;
  }
  var sapp = (app) => app;
  function openObsidianTab(app, tabId, filter) {
    const s = sapp(app).setting;
    s?.open?.();
    s?.openTabById?.(tabId);
    if (filter) {
      const t = s?.activeTab;
      t?.searchComponent?.setValue?.(filter);
      t?.updateHotkeyVisibility?.();
    }
  }
  function obsidianTabButton(host, o) {
    const b = btn(mountOf(host), o.label, "ghost sm");
    b.addEventListener("click", () => openObsidianTab(o.app, o.tab, o.filter));
    return b;
  }
  var FIELDS = "input:not([type=hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled])";
  var FOCUSABLE = `${FIELDS}, button:not([disabled]), [tabindex]:not([tabindex="-1"])`;
  var shown = (el) => {
    for (let x = el; x; x = x.parentElement) if (x.hidden) return false;
    return true;
  };
  function firstField(el) {
    for (const sel of [FIELDS, FOCUSABLE]) {
      if (el.matches?.(sel) && shown(el)) return el;
      const f = Array.from(el.querySelectorAll?.(sel) ?? []).find(shown);
      if (f) return f;
    }
    return null;
  }
  function findIn(root, id) {
    if (root.id === id) return root;
    for (const c of Array.from(root.children)) {
      const f = findIn(c, id);
      if (f) return f;
    }
    return null;
  }
  function openSettings(app, pluginId, anchor) {
    const s = sapp(app).setting;
    s?.open?.();
    s?.openTabById?.(pluginId);
    if (!anchor) return Promise.resolve(!!s?.openTabById);
    const root = s?.activeTab?.containerEl;
    if (!root) return Promise.resolve(false);
    const win = winOf(root);
    const go = () => {
      const el = findIn(root, anchor);
      if (!el) return false;
      const det = el.closest?.("details") ?? null;
      if (det && !det.open) det.open = true;
      el.scrollIntoView?.({ block: "start", behavior: "smooth" });
      firstField(el)?.focus?.();
      return true;
    };
    return new Promise((done) => win.setTimeout(() => go() ? done(true) : win.setTimeout(() => done(go()), 120), 0));
  }
  function confirmInPlace(button, o) {
    button.addEventListener("click", () => {
      const parent = button.parentElement;
      if (!parent) return;
      const box = newEl(button, "span");
      box.className = "ik-set-confirm";
      box.setAttribute("role", "group");
      parent.insertBefore(box, button);
      hide(button, true);
      mk(box, "span", "ik-set-confirm__ask", o.ask);
      const yes = btn(box, o.confirm, "sm");
      yes.classList.add("ik-set-confirm__yes");
      const no = btn(box, "Cancel", "ghost sm");
      const back = () => {
        box.remove();
        hide(button, false);
        button.focus?.();
      };
      yes.addEventListener("click", () => {
        back();
        void o.run();
      });
      no.addEventListener("click", back);
      box.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          back();
        }
      });
      no.focus?.();
    });
  }
  function empty(host, o) {
    const e = mk(host, "div", "ik-empty ik-empty--compact");
    mk(e, "div", "ik-empty__title", o.title);
    if (o.text) mk(e, "div", "ik-empty__text", o.text);
    if (o.action) {
      const a = o.action;
      btn(e, a.label, "sm").addEventListener("click", () => {
        void a.run();
      });
    }
    return e;
  }
  var CONNECT_STATES = ["off", "checking", "on", "error", "partial"];
  function secretField(host, o) {
    const el = mk(mountOf(host), "div", "ik-set-secret");
    let input = null;
    const api = {
      el,
      get input() {
        return input;
      },
      setSaved(saved) {
        draw(saved);
      },
      submit() {
        const v = input?.value.trim() ?? "";
        if (!v) return;
        if (input) input.value = "";
        o.onInput?.(false);
        void o.onSave(v);
      },
      value: () => input?.value.trim() ?? ""
    };
    const draw = (saved) => {
      el.textContent = "";
      input = null;
      el.classList.toggle("is-saved", saved);
      if (saved) {
        const s = mk(el, "span", "ik-set-secret__saved");
        mk(s, "span", "ik-set-secret__dots", "••••").setAttribute("aria-hidden", "true");
        mk(s, "span", "", o.savedText ?? "saved on this device");
        btn(el, "Replace", "ghost sm").addEventListener("click", () => {
          draw(false);
          input?.focus?.();
        });
        return;
      }
      const field = mk(el, "div", "ik-field ik-set-secret__field");
      input = mk(field, "input");
      input.type = "password";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", o.label);
      if (o.placeholder) input.placeholder = o.placeholder;
      const inp = input;
      inp.addEventListener("input", () => o.onInput?.(!!inp.value.trim()));
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" && o.submit !== null) {
          ev.preventDefault();
          api.submit();
        }
      });
      const paste = btn(field, "Paste", "ghost sm");
      paste.addEventListener("click", () => {
        const clip = winOf(el).navigator?.clipboard;
        void clip?.readText?.().then((t) => {
          inp.value = t.trim();
          o.onInput?.(!!inp.value);
          inp.focus?.();
        }, () => inp.focus?.());
      });
      if (o.submit !== null) btn(el, o.submit ?? "Save", "sm").addEventListener("click", () => api.submit());
    };
    draw(o.saved);
    return api;
  }
  var statusClass = (s) => `is-${s}`;
  function connectBlock(page, o) {
    const el = mk(page, "section", "ik-set-group ik-set-connect");
    el.id = `connect-${o.service}`;
    const card = mk(el, "div", "ik-set-group__body");
    const head = mk(card, "div", "ik-set-connect__head");
    icon(mk(head, "span", "ik-set-connect__logo"), o.logo ?? "plug").setAttribute("aria-hidden", "true");
    const who = mk(head, "div", "ik-set-connect__who");
    const name = mk(who, "div", "ik-set-connect__name", o.name);
    name.setAttribute("role", "heading");
    name.setAttribute("aria-level", "3");
    const status = mk(who, "div", "ik-set-status ik-set-connect__sub");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    mk(status, "span", "ik-dot");
    const statusText = mk(status, "span", "ik-set-status__text");
    const button = btn(head, "", "");
    button.classList.add("ik-set-connect__btn");
    const label = mk(button, "span", "ik-set-connect__label");
    mk(button, "span", "ik-key ik-set-connect__key", "↵").setAttribute("aria-hidden", "true");
    let steps = null, secret = null, pasted = false;
    if (o.token) {
      const t = o.token;
      steps = mk(card, "ol", "ik-set-steps");
      t.steps.forEach((st) => {
        const li = mk(steps, "li", "ik-set-steps__step");
        const s = typeof st === "string" ? { text: st } : st;
        if (s.href) link(li, { text: s.text, href: s.href });
        else li.textContent = s.text;
      });
      const last = steps.lastElementChild ?? steps;
      secret = secretField(last, { saved: false, label: t.label, placeholder: t.placeholder, submit: null, onSave: (v) => t.connect(v), onInput: (has) => {
        pasted = has;
        draw();
      } });
      secret.input?.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          if (pasted) button.click();
        }
      });
    }
    const body = mk(card, "div", "ik-set-connect__body");
    let foot = null;
    if (o.foot) {
      foot = mk(card, "div", "ik-set-connect__foot");
      if (o.foot.disconnect) {
        const d = o.foot.disconnect;
        const off = btn(foot, "Disconnect", "ghost sm");
        off.classList.add("ik-set-connect__off");
        confirmInPlace(off, { ask: d.ask, confirm: "Disconnect", run: d.run });
      }
      if (o.foot.manage) link(foot, { text: o.foot.manage.label, href: o.foot.manage.href }).classList.add("ik-set-connect__manage");
    }
    let view = { state: o.state, status: o.status, action: o.action ?? null };
    const draw = () => {
      for (const s of CONNECT_STATES) el.classList.remove(statusClass(s));
      el.classList.add(statusClass(view.state));
      el.setAttribute("data-state", view.state);
      statusText.textContent = view.status;
      const off = view.state === "off";
      const tokenWaits = off && !!o.token;
      const action = tokenWaits ? pasted ? { label: "Connect", run: () => secret?.submit() } : null : view.action ?? null;
      label.textContent = action?.label ?? "";
      hide(button, !action);
      button.disabled = view.state === "checking";
      if (steps) hide(steps, !off);
      hide(body, !(view.state === "on" || view.state === "partial"));
      if (foot) hide(foot, off || view.state === "checking");
    };
    button.addEventListener("click", () => {
      if (button.disabled) return;
      if (view.state === "off" && o.token) {
        if (pasted) secret?.submit();
        return;
      }
      void view.action?.run();
    });
    draw();
    return { el, body, button, secret, view: () => ({ ...view }), setState(v) {
      view = { ...v, action: v.action ?? null };
      draw();
    } };
  }
  function keyTable(host, o) {
    const el = mk(host, "div", "ik-set-keys");
    const mac = isMac();
    const row = (into, r) => {
      const line = mk(into, "div", "ik-set-keys__row");
      mk(line, "span", "ik-set-keys__name", r.name);
      mk(line, "span", "ik-key", chordCaps(r.keys, mac));
    };
    const fold = o.fold ?? 8;
    o.rows.slice(0, fold).forEach((r) => row(el, r));
    if (o.rows.length > fold) {
      const more = mk(el, "details", "ik-set-keys__more");
      mk(more, "summary", "ik-set-keys__all", `All keys (${o.rows.length})`);
      o.rows.slice(fold).forEach((r) => row(more, r));
    }
    return el;
  }
  var HINTS_MAX = 3;
  function hintsOf(hints, mac) {
    return hints.map((h) => Array.isArray(h) ? { keys: h[0], label: h[1] } : h).filter((h) => h && h.keys && h.label).slice(0, HINTS_MAX).map((h) => ({ keys: /[A-Za-z]\+./.test(h.keys) ? chordCaps(h.keys, mac) : h.keys, label: h.label }));
  }
  function keyHints(host, o) {
    const el = mk(host, "div", `ik-hints${o.bar ? " ik-hints--bar" : ""}${o.cls ? ` ${o.cls}` : ""}`);
    setHints(el, o.hints);
    return el;
  }
  function setHints(el, hints) {
    el.textContent = "";
    for (const h of hintsOf(hints, isMac())) {
      const hint = mk(el, "span", "ik-hint");
      mk(hint, "kbd", "ik-key ik-key--quiet", h.keys);
      mk(hint, "span", "ik-hint__label", h.label);
    }
  }
  var advancedKey = (pluginId) => `icor-kit:settings-advanced:${pluginId}`;
  function advanced(page, o) {
    const el = mk(page, "details", "ik-set-advanced");
    const sum = mk(el, "summary", "ik-set-advanced__summary");
    const words = mk(sum, "span", "ik-set-advanced__words");
    mk(words, "span", "ik-set-advanced__title", o.title ?? "Advanced");
    mk(words, "span", "ik-set-advanced__sub", o.sub ?? "Folders, keys, programs and logs");
    icon(mk(sum, "span", "ik-set-advanced__chev"), "chevron-right").setAttribute("aria-hidden", "true");
    const body = mk(el, "div", "ik-set-advanced__body");
    const store = (() => {
      try {
        return winOf(page).localStorage ?? null;
      } catch {
        return null;
      }
    })();
    const key = advancedKey(o.pluginId);
    try {
      el.open = o.open ?? store?.getItem(key) === "open";
    } catch {
      el.open = !!o.open;
    }
    el.addEventListener("toggle", () => {
      try {
        store?.setItem(key, el.open ? "open" : "closed");
      } catch (e) {
        kitQuiet(e);
      }
    });
    return { el, body };
  }
  function select(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-field ik-select");
    const sel = mk(wrap, "select");
    for (const [v, l] of o.options) {
      const op = mk(sel, "option", "", l);
      op.value = v;
    }
    sel.value = o.value;
    if (o.label) sel.setAttribute("aria-label", o.label);
    icon(mk(wrap, "span", "ik-select__chev"), "chevron-down").setAttribute("aria-hidden", "true");
    sel.addEventListener("change", () => {
      void o.onChange(sel.value);
    });
    return sel;
  }
  function segFits(labels, column = 240) {
    if (labels.length > 3) return false;
    const width = 6 + labels.reduce((w, l) => w + 24 + l.length * 6.6, 0) + (labels.length - 1) * 2;
    return width <= column;
  }
  var rangeText = (min, max, unit) => `Between ${min} and ${max}${unit ? ` ${unit}` : ""}`;
  function numberIn(text, min = -Infinity, max = Infinity) {
    const t = text.trim().replace(",", ".");
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    const n = Number(t);
    return n >= min && n <= max ? n : null;
  }
  function numberField(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-field ik-set-number");
    const input = mk(wrap, "input");
    input.type = "text";
    input.inputMode = "decimal";
    input.value = String(o.value);
    if (o.label) input.setAttribute("aria-label", o.label);
    if (o.unit) mk(wrap, "span", "ik-field__unit", o.unit);
    const desc = isSetting(host) ? host.descEl : null;
    const said = desc?.textContent ?? "";
    input.addEventListener("input", () => {
      const n = numberIn(input.value, o.min, o.max);
      wrap.classList.toggle("is-bad", n === null);
      input.setAttribute("aria-invalid", String(n === null));
      if (desc) {
        desc.textContent = n === null && o.min !== void 0 && o.max !== void 0 ? rangeText(o.min, o.max, o.unit) : said;
        desc.classList.toggle("is-bad", n === null);
      }
      if (n !== null) void o.onChange(n);
    });
    return input;
  }
  function parseTime(text) {
    const m = /^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm|a\.m\.|p\.m\.)?$/.exec(text.trim().toLowerCase().replace(/\s+/g, ""));
    if (!m?.[1]) return null;
    let h = Number(m[1]);
    const min = Number(m[2] ?? 0);
    const ap = m[3]?.charAt(0);
    if (min > 59) return null;
    if (ap) {
      if (h < 1 || h > 12) return null;
      h = h % 12 + (ap === "p" ? 12 : 0);
    }
    if (h > 23) return null;
    return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
  }
  function timeRange(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-time");
    let from = o.from, to = o.to;
    const field = (value, which, set) => {
      const f = mk(wrap, "div", "ik-field ik-set-time__field");
      const i = mk(f, "input");
      i.type = "text";
      i.value = value;
      i.setAttribute("aria-label", `${o.label ?? "Time"}, ${which}`);
      i.addEventListener("change", () => {
        const v = parseTime(i.value);
        f.classList.toggle("is-bad", v === null);
        if (v === null) return;
        i.value = v;
        set(v);
        void o.onChange(from, to);
      });
      return i;
    };
    field(from, "from", (v) => {
      from = v;
    });
    mk(wrap, "span", "ik-set-time__dash", "–").setAttribute("aria-hidden", "true");
    field(to, "to", (v) => {
      to = v;
    });
    return wrap;
  }
  function vaultFolders(app) {
    const v = sapp(app).vault;
    const all = v?.getAllFolders?.(false)?.map((f) => f.path) ?? (v?.getAllLoadedFiles?.() ?? []).filter((f) => Array.isArray(f.children)).map((f) => f.path);
    return all.filter((p) => p && p !== "/").sort((a, b) => a.localeCompare(b));
  }
  function pickFolder(app, chosen, placeholder = "Pick a folder") {
    const Modal = OB?.FuzzySuggestModal;
    if (!Modal) return;
    const folders = vaultFolders(app);
    const m = new Modal(app);
    m.getItems = () => folders;
    m.getItemText = (f) => f;
    m.onChooseItem = (f) => {
      void chosen(f);
    };
    m.setPlaceholder(placeholder);
    m.open();
  }
  var lastPart = (p) => p.split("/").filter(Boolean).pop() ?? p;
  function folderPicker(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-folder-wrap");
    const b = mk(wrap, "button", "ik-set-folder");
    b.type = "button";
    icon(mk(b, "span", "ik-set-folder__icon"), "folder").setAttribute("aria-hidden", "true");
    const name = mk(b, "span", "ik-set-folder__name");
    const reset = btn(wrap, "↺ Default", "ghost sm");
    reset.classList.add("ik-set-folder__reset");
    let value = o.value;
    const draw = () => {
      name.textContent = value ? lastPart(value) : o.emptyText ?? "Pick a folder";
      b.classList.toggle("is-empty", !value);
      b.setAttribute("aria-label", value ? `Folder: ${value}. Change` : o.emptyText ?? "Pick a folder");
      if (OB?.setTooltip) OB.setTooltip(b, value || (o.emptyText ?? ""));
      else b.title = value;
      hide(reset, o.defaultValue === void 0 || value === o.defaultValue);
    };
    const set = (p) => {
      value = p;
      draw();
      void o.onChange(p);
    };
    b.addEventListener("click", () => pickFolder(o.app, set));
    reset.addEventListener("click", () => set(o.defaultValue ?? ""));
    draw();
    return wrap;
  }
  function folderChips(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-chips");
    let values = [...o.values];
    const draw = () => {
      wrap.textContent = "";
      for (const p of values) {
        const c = mk(wrap, "span", "ik-chip ik-set-chip");
        mk(c, "span", "", lastPart(p));
        if (OB?.setTooltip) OB.setTooltip(c, p);
        else c.title = p;
        const x = mk(c, "button", "ik-set-chip__x");
        x.type = "button";
        x.setAttribute("aria-label", `Remove ${p}`);
        icon(x, "x");
        x.addEventListener("click", () => {
          values = values.filter((v) => v !== p);
          draw();
          void o.onChange(values);
        });
      }
      btn(wrap, "Add folder", "ghost sm").addEventListener("click", () => pickFolder(o.app, (p) => {
        if (!values.includes(p)) {
          values = [...values, p];
          draw();
          void o.onChange(values);
        }
      }));
    };
    draw();
    return wrap;
  }
  var MOD_KEYS = /* @__PURE__ */ new Set(["Shift", "Control", "Alt", "Meta", "OS", "AltGraph", "CapsLock"]);
  var KEY_NAMES = { " ": "Space", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Enter: "Enter", Tab: "Tab", Backspace: "Backspace", Delete: "Delete", Escape: "Escape" };
  function chordOf(e, mac) {
    if (MOD_KEYS.has(e.key)) return null;
    const code = e.code ?? "";
    let key = /^Key([A-Z])$/.exec(code)?.[1] ?? /^Digit(\d)$/.exec(code)?.[1] ?? KEY_NAMES[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key);
    if (!key) return null;
    if (key === "Dead") key = code || key;
    const mods = [];
    if (mac ? e.metaKey : e.ctrlKey) mods.push("Mod");
    if (mac && e.ctrlKey) mods.push("Ctrl");
    if (!mac && e.metaKey) mods.push("Meta");
    if (e.altKey) mods.push("Alt");
    if (e.shiftKey) mods.push("Shift");
    return [...mods, key].join("+");
  }
  var MAC_SIGNS = { Ctrl: "⌃", Alt: "⌥", Shift: "⇧", Mod: "⌘", Meta: "⌘", Up: "↑", Down: "↓", Left: "←", Right: "→", Enter: "↵", Backspace: "⌫", Delete: "⌦", Escape: "esc", Tab: "⇥", Space: "Space" };
  var MAC_ORDER = ["Ctrl", "Alt", "Shift", "Mod", "Meta"];
  function chordCaps(chord, mac) {
    const parts = chord.split("+").filter(Boolean);
    const key = parts.pop() ?? "";
    if (mac) {
      const mods = [...parts].sort((a, b) => MAC_ORDER.indexOf(a) - MAC_ORDER.indexOf(b));
      return mods.map((m) => MAC_SIGNS[m] ?? m).join("") + (MAC_SIGNS[key] ?? key);
    }
    const names = { Mod: "Ctrl", Meta: "Win" };
    const order = ["Mod", "Ctrl", "Meta", "Alt", "Shift"];
    return [...parts].sort((a, b) => order.indexOf(a) - order.indexOf(b)).map((m) => names[m] ?? m).concat(key).join("+");
  }
  var isMac = () => OB?.Platform?.isMacOS ?? false;
  function hotkeyField(host, o) {
    const root = mk(mountOf(host), "div", "ik-set-hotkey-wrap");
    const field = mk(root, "div", "ik-field ik-set-hotkey");
    const rec = mk(field, "button", "ik-set-hotkey__keys");
    rec.type = "button";
    const clear = mk(field, "button", "ik-set-hotkey__clear");
    clear.type = "button";
    clear.setAttribute("aria-label", "Clear shortcut");
    icon(clear, "x");
    const msg = mk(root, "div", "ik-set-hotkey__msg");
    msg.setAttribute("role", "status");
    let value = o.value, recording = false;
    const mac = isMac();
    const draw = () => {
      rec.textContent = "";
      field.classList.toggle("is-recording", recording);
      if (recording) rec.textContent = "Press keys…";
      else if (value) mk(rec, "span", "ik-key", chordCaps(value, mac));
      else mk(rec, "span", "ik-set-hotkey__placeholder", o.placeholder ?? "Record shortcut");
      rec.setAttribute("aria-label", `${o.label ?? "Shortcut"}: ${recording ? "press keys" : value ? chordCaps(value, mac) : "none"}`);
      hide(clear, !value || recording);
      msg.textContent = "";
      const who = value && !recording ? o.conflict?.(value) : null;
      field.classList.toggle("is-bad", !!who);
      root.classList.toggle("is-bad", !!who);
      if (who) msg.textContent = `${chordCaps(value, mac)} is taken by ${who}. Pick another.`;
      else if (!value && !recording && o.suggest) {
        const s = o.suggest;
        const use = btn(msg, `Use ${chordCaps(s, mac)}`, "ghost sm");
        use.classList.add("ik-set-hotkey__suggest");
        use.addEventListener("click", () => api.set(s));
      }
    };
    const api = { el: root, value: () => value, set(c) {
      value = c;
      recording = false;
      draw();
      void o.onChange(c);
    } };
    rec.addEventListener("click", () => {
      recording = !recording;
      draw();
    });
    rec.addEventListener("blur", () => {
      if (recording) {
        recording = false;
        draw();
      }
    });
    rec.addEventListener("keydown", (k) => {
      if (!recording) return;
      k.preventDefault();
      k.stopPropagation();
      if (k.key === "Escape") {
        recording = false;
        draw();
        return;
      }
      const c = chordOf(k, mac);
      if (c) api.set(c);
    });
    clear.addEventListener("click", () => api.set(null));
    draw();
    return api;
  }
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function dayPicker(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-days");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Days");
    const on = new Set(o.value);
    const order = o.mondayFirst === false ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 0];
    for (const d of order) {
      const b = mk(wrap, "button", "ik-set-day", (DAY_NAMES[d] ?? "?").charAt(0));
      b.type = "button";
      b.setAttribute("aria-label", DAY_NAMES[d] ?? "");
      b.setAttribute("aria-pressed", String(on.has(d)));
      b.addEventListener("click", () => {
        if (on.has(d)) on.delete(d);
        else on.add(d);
        b.setAttribute("aria-pressed", String(on.has(d)));
        void o.onChange(order.filter((x) => on.has(x)));
      });
    }
    return wrap;
  }
  function list(host, o) {
    const el = mk(host, "div", "ik-set-list");
    const max = o.max ?? 8;
    if (!o.items.length && o.empty) {
      empty(el, o.empty);
      return el;
    }
    const rows = mk(el, "div", "ik-set-list__rows");
    const items = o.items.map((it) => {
      const r = mk(rows, "div", "ik-set-list__row");
      if (it.icon) icon(mk(r, "span", "ik-set-list__icon"), it.icon).setAttribute("aria-hidden", "true");
      const main = mk(r, "div", "ik-set-list__main");
      mk(main, "span", "ik-set-list__name", it.name);
      if (it.sub) {
        mk(main, "span", "ik-set-list__sub", it.sub);
        r.classList.add("has-sub");
      }
      if (it.status) mk(r, "span", "ik-set-list__status", it.status);
      if (it.menu?.length) {
        const m = mk(r, "button", "ik-icon-btn ik-set-list__menu");
        m.type = "button";
        m.setAttribute("aria-label", `More for ${it.name}`);
        icon(m, "more-horizontal");
        const acts = it.menu;
        m.addEventListener("click", (ev) => {
          const Menu = OB?.Menu;
          if (Menu) {
            const menu = new Menu();
            for (const a of acts) menu.addItem((i) => {
              i.setTitle(a.label);
              i.onClick(() => {
                void a.run();
              });
            });
            menu.showAtMouseEvent(ev);
          } else if (acts[0]) void acts[0].run();
        });
      }
      return r;
    });
    const foot = mk(el, "div", "ik-set-list__foot");
    if (items.length > max) {
      const shown3 = max - 2;
      items.slice(shown3).forEach((r) => hide(r, true));
      const all = btn(foot, `Show all (${items.length})`, "ghost sm");
      all.classList.add("ik-set-list__all");
      all.addEventListener("click", () => {
        items.forEach((r) => hide(r, false));
        all.remove();
      });
    }
    if (o.add) {
      const a = o.add;
      const b = btn(foot, a.label, "ghost sm");
      b.classList.add("ik-set-list__add");
      b.addEventListener("click", () => {
        void a.run();
      });
    }
    if (!foot.childElementCount) foot.remove();
    return el;
  }
  var SUITE_FILE = ".icor-for-life/suite.json";
  var DEFAULT_ENV_FILE = ".icor-for-life/.env";
  var KEYS_EVENT = "icor-kit:keys";
  function keychainUsable(app) {
    const s = sapp(app).secretStorage;
    return !!s && typeof s.getSecret === "function" && typeof s.setSecret === "function";
  }
  function keyStoreFrom(app, v) {
    if (!v || typeof v !== "object") return null;
    const o = v;
    if (o.where !== "secret-storage" && o.where !== "env-file") return null;
    const file = typeof o.envFile === "string" && o.envFile.trim() && !o.envFile.includes("..") ? o.envFile.trim().replace(/^\/+/, "") : DEFAULT_ENV_FILE;
    return { where: o.where === "secret-storage" && !keychainUsable(app) ? "env-file" : o.where, envFile: file };
  }
  var defaultKeyStore = (app) => ({ where: keychainUsable(app) ? "secret-storage" : "env-file", envFile: DEFAULT_ENV_FILE });
  async function readKeyStore(app, fallback) {
    const a = sapp(app).vault?.adapter;
    try {
      if (a?.exists && a.read && await a.exists(SUITE_FILE)) {
        const s = keyStoreFrom(app, JSON.parse(await a.read(SUITE_FILE))?.keys);
        if (s) return s;
      }
    } catch (e) {
      kitQuiet(e);
    }
    return keyStoreFrom(app, fallback ?? null) ?? defaultKeyStore(app);
  }
  async function writeKeyStore(app, ks) {
    const sound = keyStoreFrom(app, ks) ?? defaultKeyStore(app);
    const a = sapp(app).vault?.adapter;
    if (!a?.write) throw new Error("ICOR kit: this vault cannot be written");
    let all = {};
    try {
      if (a.exists && a.read && await a.exists(SUITE_FILE)) all = JSON.parse(await a.read(SUITE_FILE));
    } catch {
      all = {};
    }
    const dir = SUITE_FILE.split("/").slice(0, -1).join("/");
    try {
      if (a.exists && a.mkdir && !await a.exists(dir)) await a.mkdir(dir);
    } catch (e) {
      kitQuiet(e);
    }
    await a.write(SUITE_FILE, `${JSON.stringify({ ...all, keys: sound }, null, 2)}
`);
    sapp(app).workspace?.trigger?.(KEYS_EVENT, sound);
    return sound;
  }
  function onKeyStoreChange(app, owner, cb) {
    const ref = sapp(app).workspace?.on?.(KEYS_EVENT, (ks) => {
      void cb(ks);
    });
    if (ref) owner.registerEvent(ref);
  }
  var KEYCHAIN_NAME = "Obsidian's keychain";
  var keyStoreText = (ks) => ks.where === "secret-storage" ? KEYCHAIN_NAME : `A file in the vault: ${ks.envFile}`;
  var KEYS_INFO = "Every ICOR plugin keeps its keys in one place. Obsidian's keychain (Settings, Keychain) keeps them outside the vault and outside data.json. A file in the vault goes wherever the vault goes: keep it out of shared folders.";
  function keysRow(container, o) {
    const s = setRow(container, {
      name: "Keys",
      sub: keyStoreText(o.current),
      info: KEYS_INFO
    });
    const opts = [["env-file", "A file in the vault"]];
    if (keychainUsable(o.app)) opts.unshift(["secret-storage", KEYCHAIN_NAME]);
    select(s, {
      options: opts,
      value: o.current.where,
      label: "Where keys are kept",
      onChange: async (v) => {
        const ks = await writeKeyStore(o.app, { ...o.current, where: v });
        s.descEl.textContent = keyStoreText(ks);
        await o.onChange?.(ks);
      }
    });
    return s;
  }
  var SEARCH_TAB_CLASS = "ik-set-tab--search";
  function searchDefinition(row) {
    const d = { name: row.name };
    if (row.sub) d.desc = row.sub;
    if (row.aliases?.length) d.aliases = [...row.aliases];
    if (row.visible !== void 0) d.visible = row.visible;
    if (row.control) d.control = row.control;
    return d;
  }
  function drawSearchablePage(el, draw) {
    const pageIn = () => Array.from(el.children).find((c) => c.classList.contains("ik-set")) ?? null;
    const once = () => {
      pageIn()?.remove();
      el.classList.add("ik-set-tab", SEARCH_TAB_CLASS);
      void draw(el);
    };
    once();
    const win = winOf(el);
    win?.requestAnimationFrame?.(() => {
      if (!pageIn()) once();
    });
  }
  function searchableSettings(tab, o) {
    const page = { id: "ik-set-page", name: o.name, searchable: false, render: () => drawSearchablePage(tab.containerEl, o.draw) };
    const used = /* @__PURE__ */ new Set([settingKey(page, 0)]);
    const rows = searchRowsOnce(o.rows).map((row) => {
      const d = searchDefinition(row);
      const base = row.id ?? (row.group ? `${row.group} · ${row.name}` : row.name);
      let id = base;
      for (let n = 2; used.has(`id:${id}`); n++) id = `${base} #${n}`;
      used.add(`id:${id}`);
      return { id, ...d };
    });
    return [page, ...rows];
  }
  function searchRowsOnce(rows) {
    const byKey = /* @__PURE__ */ new Map();
    for (const r of rows) if (r.control) byKey.set(r.control.key, [...byKey.get(r.control.key) ?? [], r]);
    const out = [];
    for (const r of rows) {
      if (!r.control) {
        out.push(r);
        continue;
      }
      const same = byKey.get(r.control.key) ?? [r];
      const keep = same.find((x) => x.primary) ?? same[0];
      if (r !== keep) continue;
      if (same.length === 1) {
        out.push(r);
        continue;
      }
      const words = [];
      for (const x of same) for (const w of [x.name, ...x.aliases ?? []]) if (w !== keep.name && !words.includes(w)) words.push(w);
      const shown3 = (x) => x.visible === void 0 ? true : typeof x.visible === "function" ? x.visible() : x.visible;
      const merged = { ...keep, aliases: words };
      if (same.every((x) => x.visible !== void 0)) merged.visible = () => same.some(shown3);
      else delete merged.visible;
      out.push(merged);
    }
    return out;
  }
  function settingKey(d, index) {
    if (d.type === "page") return `page:${d.name ?? index}`;
    if (d.id) return `id:${d.id}`;
    if (d.control) return `ctrl:${d.control.key}`;
    if (d.name) return `name:${d.name}`;
    return `item#${index}`;
  }
  function duplicateSettingKeys(defs) {
    const dup = [];
    const seen = /* @__PURE__ */ new Set();
    defs.forEach((d, i) => {
      const label = typeof d.id === "string" ? d.id : typeof d.heading === "string" ? d.heading : `#${i}`;
      const k = d.type === "group" || d.type === "list" ? `${d.type}:${label}` : settingKey(d, i);
      if (seen.has(k)) {
        if (!dup.includes(k)) dup.push(k);
      } else seen.add(k);
      if (Array.isArray(d.items)) {
        for (const k2 of duplicateSettingKeys(d.items)) if (!dup.includes(k2)) dup.push(k2);
      }
    });
    return dup;
  }
  var SETTINGS_JARGON = [
    ["env", /\benv\b/i],
    ["data.json", /data\.json/i],
    ["keychain id", /keychain id/i],
    ["CLI", /\bCLI\b/],
    ["PATH", /\bPATH\b/],
    ["runtime", /\bruntime\b/i],
    ["schema", /\bschema\b/i],
    ["_System", /_System/],
    ["IMAP", /\bIMAP\b/i],
    ["TLS", /\bTLS\b/],
    ["iCal", /\biCal\b/i],
    ["ICS", /\bICS\b/],
    ["webcal", /\bwebcal\b/i],
    ["client ID", /client ID/i],
    ["moment tokens", /moment tokens?/i],
    ["SVG", /\bSVG\b/],
    ["JSON", /\bJSON\b/],
    ["Electron", /\bElectron\b/],
    ["WebGL", /\bWebGL\b/i],
    ["DOM", /\bDOM\b/],
    ["pty", /\bpty\b/i],
    ["chords", /\bchords?\b/i],
    ["subtree", /\bsubtrees?\b/i],
    ["outdent", /\boutdent/i]
  ];
  function jargonIn(text) {
    return SETTINGS_JARGON.filter(([, re]) => re.test(text)).map(([w]) => w);
  }

  // kit/controls.ts
  function segStep(i, disabled, key) {
    const n = disabled.length;
    if (!n) return -1;
    const ok = (j) => j >= 0 && j < n && !disabled[j];
    if (key === "Home") {
      for (let j = 0; j < n; j++) if (ok(j)) return j;
      return -1;
    }
    if (key === "End") {
      for (let j = n - 1; j >= 0; j--) if (ok(j)) return j;
      return -1;
    }
    const d = key === "ArrowRight" || key === "ArrowDown" ? 1 : key === "ArrowLeft" || key === "ArrowUp" ? -1 : 0;
    if (!d) return -1;
    for (let k = 1; k <= n; k++) {
      const j = (((i < 0 ? d > 0 ? -1 : 0 : i) + d * k) % n + n) % n;
      if (ok(j)) return j;
    }
    return -1;
  }
  function segKeyTip(label, key, tip2) {
    const k = (key ?? "").trim();
    return k ? `${tip2 || label} · ${k.replace(/^Mod\+/i, isMac2() ? "⌘" : "Ctrl+")}` : tip2 || label;
  }
  var isMac2 = () => {
    try {
      return /Mac|iPhone|iPad/.test(mainWin()?.navigator?.platform ?? "");
    } catch {
      return false;
    }
  };
  var segUid = 0;
  var refocus = { id: "", until: 0 };
  function segmentedControl(parent, spec) {
    const doc = docOf(parent);
    const role = spec.role ?? "tablist";
    const itemRole = role === "tablist" ? "tab" : "radio";
    const on = role === "tablist" ? "aria-selected" : "aria-checked";
    const el = newEl(doc, "div");
    el.className = ["ik-seg", spec.icons ? "ik-seg--icons" : "", spec.size === "sm" ? "ik-seg--sm" : "", spec.fill ? "ik-seg--fill" : "", spec.scroll ? "ik-seg--scroll" : "", spec.cls ?? ""].filter(Boolean).join(" ");
    el.setAttribute("role", role);
    const nameEl = newEl(doc, "span");
    nameEl.id = `ik-seg-${++segUid}`;
    nameEl.hidden = true;
    nameEl.textContent = spec.label;
    el.appendChild(nameEl);
    el.setAttribute("aria-labelledby", nameEl.id);
    if (spec.id) el.dataset.segId = spec.id;
    parent.appendChild(el);
    let value = spec.value;
    const buttons = [];
    for (const o of spec.options) {
      const b = newEl(doc, "button");
      b.type = "button";
      const iconOnly = !!(spec.icons || o.iconOnly) && !!o.icon;
      b.className = ["ik-seg__opt", iconOnly ? "ik-seg__opt--icon" : "", o.cls ?? ""].filter(Boolean).join(" ");
      b.setAttribute("role", itemRole);
      b.dataset.value = o.value;
      if (o.icon) {
        const i = newEl(doc, "span");
        i.className = "ik-seg__icon";
        i.setAttribute("aria-hidden", "true");
        b.appendChild(i);
        drawIcon(i, o.icon);
      }
      const l = newEl(doc, "span");
      l.className = "ik-seg__label";
      l.textContent = o.label;
      b.appendChild(l);
      if (o.count !== void 0 && o.count !== "") {
        const c = newEl(doc, "span");
        c.className = "ik-seg__count";
        c.textContent = String(o.count);
        b.appendChild(c);
      }
      if (o.key) b.setAttribute("aria-keyshortcuts", o.key);
      if (iconOnly) {
        b.setAttribute("aria-label", o.tip || o.label);
        if (o.key) b.title = segKeyTip(o.label, o.key, o.tip);
      } else if (o.key || o.tip) b.title = segKeyTip(o.label, o.key, o.tip);
      if (o.disabled) b.setAttribute("aria-disabled", "true");
      if (role === "tablist" && spec.controls) b.setAttribute("aria-controls", `${spec.controls}-${o.value}`);
      b.addEventListener("click", (ev) => choose(o.value, ev));
      el.appendChild(b);
      buttons.push(b);
    }
    const paint = () => {
      const at = buttons.findIndex((b) => b.dataset.value === value);
      const stop = at >= 0 ? at : buttons.findIndex((b) => b.getAttribute("aria-disabled") !== "true");
      buttons.forEach((b, i) => {
        const sel = b.dataset.value === value;
        b.setAttribute(on, String(sel));
        b.classList.toggle("is-sel", sel);
        b.tabIndex = i === stop ? 0 : -1;
      });
    };
    const choose = (v, ev) => {
      const b = buttons.find((x) => x.dataset.value === v);
      if (!b || b.getAttribute("aria-disabled") === "true") return;
      const changed = v !== value;
      value = v;
      paint();
      if (spec.id && ev.type === "keydown") {
        refocus.id = spec.id;
        refocus.until = Date.now() + 1500;
      }
      if (changed) void spec.onChange(v, ev);
    };
    el.addEventListener("keydown", (ev) => {
      if (ev.defaultPrevented || ev.altKey || ev.metaKey || ev.ctrlKey) return;
      if (role === "tablist" && (ev.key === "ArrowUp" || ev.key === "ArrowDown")) return;
      const i = buttons.indexOf(doc.activeElement);
      if (i < 0) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        ev.stopPropagation();
        choose(buttons[i]?.dataset.value ?? "", ev);
        return;
      }
      const n = segStep(i, buttons.map((b) => b.getAttribute("aria-disabled") === "true"), ev.key);
      if (n < 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      buttons.forEach((b, j) => {
        b.tabIndex = j === n ? 0 : -1;
      });
      const to = buttons[n];
      if (!to) return;
      to.focus();
      if (!spec.manual) choose(to.dataset.value ?? "", ev);
    });
    el.tabIndex = -1;
    el.addEventListener("focus", () => {
      buttons.find((b) => b.tabIndex === 0)?.focus();
    });
    paint();
    if (spec.id && refocus.id === spec.id && Date.now() < refocus.until) {
      refocus.id = "";
      const put = () => {
        const b = buttons.find((x) => x.tabIndex === 0);
        if (b && b.isConnected) b.focus();
      };
      try {
        winOf(parent).requestAnimationFrame(put);
      } catch {
        put();
      }
    }
    return {
      el,
      value: () => value,
      set(v) {
        value = v;
        paint();
      },
      focus() {
        buttons.find((b) => b.tabIndex === 0)?.focus();
      }
    };
  }
  function workStateOf(state) {
    const s = String(state ?? "");
    if (s === "waiting") return "paused";
    return ["captured", "open", "started", "paused", "done", "logged", "dropped"].includes(s) ? s : "open";
  }
  function statusGlyph(el, state, o = {}) {
    return kitStatus(el, workStateOf(state), o.title);
  }
  var isSettingHost = (h) => !!h.controlEl && !!h.settingEl;
  function segmented(host, o) {
    if (isSettingHost(host) && !segFits(o.options.map(([, l]) => l))) host.settingEl.classList.add("ik-set-row--stack");
    return segmentedControl(isSettingHost(host) ? host.controlEl : host, {
      label: o.label ?? "Choose one",
      role: "radiogroup",
      cls: "ik-set-seg",
      value: o.value,
      options: o.options.map(([value, label]) => ({ value, label })),
      onChange: (v) => o.onChange(v)
    }).el;
  }

  // kit/context.ts
  var CONTEXT_VIEW_TYPE = "icor-context";
  var CONTEXT_API = 1;
  var CONTEXT_CLAIM_ORDER = ["icor-for-life-objects", "icor-for-life-planner", "icor-for-life-focus", "icor-for-life-journal", "icor-for-life-chat"];
  var CONTEXT_ICON = "scan-text";
  var AUTO_OPEN_KEY = "icor-context:auto-open";
  var rankOf = (owner) => {
    const i = CONTEXT_CLAIM_ORDER.indexOf(owner);
    return i < 0 ? CONTEXT_CLAIM_ORDER.length : i;
  };
  function claimWinner(owner, candidates) {
    if (owner) return null;
    let best = null;
    for (const c of candidates) if (best === null || rankOf(c) < rankOf(best)) best = c;
    return best;
  }
  function contextApiOk(spec, api = CONTEXT_API) {
    if (!spec || typeof spec !== "object") return false;
    const s = spec;
    const views = s.views;
    return typeof s.id === "string" && !!s.id && typeof s.owner === "string" && typeof s.label === "string" && typeof s.render === "function" && (views === "*" || Array.isArray(views) && views.every((v) => typeof v === "string")) && (s.api === void 0 || typeof s.api === "number" && s.api <= api);
  }
  function partsFor(parts, viewType, ctx, api = CONTEXT_API) {
    const out = [];
    for (const p of parts) {
      if ((p.api ?? 1) > api) continue;
      if (p.views !== "*" && !p.views.includes(viewType)) continue;
      let ok = true;
      if (p.applies && ctx) {
        try {
          ok = !!p.applies(ctx);
        } catch {
          ok = false;
        }
      }
      if (ok) out.push(p);
    }
    return out.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  }
  function frontPart(ids, remembered, forced) {
    if (forced && ids.includes(forced)) return forced;
    if (remembered && ids.includes(remembered)) return remembered;
    return ids[0] ?? null;
  }
  function barFor(n) {
    return n >= 2 ? "segments" : n === 1 ? "label" : "none";
  }
  var PRESS_HOLD_MS = 1500;
  function openDecision(o) {
    const selecting = o.trigger === "click" || o.trigger === "key";
    if (!selecting) return { expand: false, reveal: false, announce: false };
    if (o.mobile) {
      const go = !!o.noPage;
      return { expand: go && o.collapsed, reveal: go, announce: go };
    }
    if (!o.autoOpen) return { expand: false, reveal: false, announce: false };
    return { expand: o.collapsed, reveal: !o.inFront || o.collapsed, announce: true };
  }
  var EMPTY_WORDS = {
    canvas: "a canvas",
    graph: "the graph",
    localgraph: "the graph",
    pdf: "a PDF",
    image: "a picture",
    audio: "a recording",
    video: "a video",
    empty: "an empty tab",
    "release-notes": "the release notes",
    search: "the search",
    webviewer: "a web page",
    "file-explorer": "the files",
    bookmarks: "the bookmarks",
    "all-properties": "the properties",
    tag: "the tags",
    markdown: "this note",
    bases: "a base",
    "icor-for-life-planner-board": "the Planner",
    "icor-for-life-planner-task": "a Planner task",
    "icor-for-life-planner-projects": "Projects",
    "icor-for-life-planner-week": "the week",
    "icor-for-life-planner-tray": "the Agenda",
    "icor-focus-view": "Focus",
    "icor-focus-inbox": "the Focus inbox",
    "icor-for-life-journal": "the Journal",
    "icor-for-life-journal-past": "the Journal",
    "icor-for-life-ink": "Handwriting",
    "icor-pdf-highlights": "the highlights",
    "icor-canvases": "the canvases",
    "icor-sqlite-viewer-browser": "a database",
    "icor-sqlite-viewer-dashboards": "the dashboards",
    "icor-sqlite-viewer-json": "a JSON file",
    "icor-chat-view": "a chat",
    "icor-chat-group-view": "a group chat",
    "icor-chat-bots-view": "the bots",
    "icor-chat-bot-details-view": "a bot",
    "icor-chat-subagent-view": "a helper's work",
    "icor-for-life-terminal": "the terminal",
    "icor-folder-place": "a folder",
    "icor-html-view": "a page",
    "myicor-dashboard": "myICOR",
    "micor-room-dash": "a room"
  };
  function emptyWords(viewType, kind) {
    if (kind && kind.trim()) return kind.trim();
    return viewType && EMPTY_WORDS[viewType] || "this tab";
  }
  function viewKindOf(view) {
    const k = view && typeof view === "object" ? view.icorContextKind : void 0;
    try {
      const v = typeof k === "function" ? k.call(view) : k;
      return typeof v === "string" ? v.trim() : "";
    } catch (e) {
      kitQuiet(e);
      return "";
    }
  }
  function subjectName(viewType, displayText) {
    if (!viewType || viewType === "empty") return "";
    return String(displayText ?? "").replace(/\s+/g, " ").trim();
  }
  function segmentStep(i, n, key) {
    if (n <= 0) return -1;
    if (key === "[") return Math.max(0, i - 1);
    if (key === "]") return Math.min(n - 1, i + 1);
    return i;
  }
  function stepIndex(i, n, key) {
    if (n <= 0) return -1;
    if (key === "Home") return 0;
    if (key === "End") return n - 1;
    if (key === "ArrowDown") return Math.min(n - 1, i + 1);
    if (key === "ArrowUp") return Math.max(0, i - 1);
    return i;
  }
  function hintsFor(dataHints, head, mac, max = 3) {
    if (dataHints) return dataHints.split(";").map((h) => h.split(":")).filter((p) => p.length === 2).map(([k = "", v = ""]) => [k, v]).slice(0, max);
    void mac;
    if (head) return [["↑↓", "move"], ["←→", "fold"], ["esc", "back"]];
    return [["↑↓", "move"], [".", "menu"], ["esc", "back"]];
  }
  var autoOpenFrom = (v) => !(v === false || v === "false");
  var mainWin = () => typeof window === "undefined" ? null : window;
  var STAND_IN = {};
  var kitHome = () => mainWin() ?? STAND_IN;
  var home = () => kitHome();
  var fire = (name, detail = {}) => {
    try {
      home().dispatchEvent(new CustomEvent(name, { detail }));
    } catch (e) {
      kitQuiet(e);
    }
  };
  function contextRegistry(version) {
    const w = home();
    if (w.icorContext && typeof w.icorContext.part === "function") return w.icorContext;
    const reg = {
      api: CONTEXT_API,
      kit: version,
      owner: null,
      parts: /* @__PURE__ */ new Map(),
      candidates: /* @__PURE__ */ new Map(),
      day: /* @__PURE__ */ new Map(),
      part(spec) {
        if (!contextApiOk(spec, reg.api)) {
          console.warn(`ICOR kit: a Context part (${String(spec?.id)}) does not have the contract's shape or needs a newer contract; not drawn`);
          return { refresh() {
          }, show() {
          }, dispose() {
          } };
        }
        reg.parts.set(spec.id, spec);
        fire("icor-context:refresh", { parts: true });
        return {
          refresh: () => fire("icor-context:refresh", { part: spec.id }),
          show: (o = {}) => fire("icor-context:show", { part: spec.id, open: o.open !== false, title: o.title ?? "", noPage: !!o.noPage }),
          dispose: () => {
            if (reg.parts.get(spec.id) === spec) {
              reg.parts.delete(spec.id);
              fire("icor-context:refresh", { parts: true });
            }
          }
        };
      }
    };
    w.icorContext = reg;
    const q = w.icorContextQueue;
    if (Array.isArray(q)) {
      for (const s of q.splice(0)) reg.part(s);
    }
    return reg;
  }
  function contextPartWith(plugin, version, spec) {
    const full = { ...spec, owner: spec.owner ?? plugin.manifest.id };
    const h = contextRegistry(version).part(full);
    plugin.register(() => h.dispose());
    return h;
  }
  function contextAutoOpen(app) {
    return autoOpenFrom(app.loadLocalStorage?.(AUTO_OPEN_KEY));
  }
  function setContextAutoOpen(app, on) {
    app.saveLocalStorage?.(AUTO_OPEN_KEY, on ? "true" : "false");
    fire("icor-context:setting", { autoOpen: on });
  }
  function mk2(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var shown2 = (el) => el.getClientRects().length > 0;
  var isMacNow = () => kitObsidian()?.Platform?.isMacOS ?? /Mac/.test(mainWin()?.navigator?.platform ?? "");
  var isMobileNow = () => !!kitObsidian()?.Platform?.isMobile || mainWin()?.icorContextForceMobile === true;
  var FRONT_KEY = "icor-context:front";
  var MIGRATED_KEY = "icor-context:migrated";
  var TRAY = "icor-for-life-planner-tray";
  var OLD_CONNECTIONS = "icor-for-life-connections";
  function sameFollow(a, b) {
    return !!a && a.leaf === b.leaf && a.path === b.path && a.kind === b.kind;
  }
  var FollowGate = class {
    last = null;
    drew(now) {
      this.last = now;
    }
    shouldDraw(now) {
      return !sameFollow(this.last, now);
    }
  };
  var PressHold = class {
    held = /* @__PURE__ */ new Map();
    press(v) {
      if (this.held.has(v)) return false;
      this.held.set(v, { all: false, parts: /* @__PURE__ */ new Set(), sections: /* @__PURE__ */ new Map() });
      return true;
    }
    holding(v) {
      return this.held.has(v);
    }
    owe(v, only, section) {
      const h = this.held.get(v);
      if (!h) return false;
      if (only && section) {
        let s = h.sections.get(only);
        if (!s) h.sections.set(only, s = /* @__PURE__ */ new Set());
        s.add(section);
      } else if (only) h.parts.add(only);
      else h.all = true;
      return true;
    }
    letGo(v) {
      const h = this.held.get(v);
      if (!h) return null;
      this.held.delete(v);
      const sections = h.all ? [] : [...h.sections].filter(([part]) => !h.parts.has(part)).map(([part, ids]) => [part, [...ids]]);
      return { all: h.all, parts: h.all ? [] : [...h.parts], ...sections.length ? { sections } : {} };
    }
  };
  var CONTEXT_DAY_PART = "day";
  var RefreshQueue = class {
    all = false;
    parts = /* @__PURE__ */ new Set();
    sections = /* @__PURE__ */ new Map();
    get empty() {
      return !this.all && !this.parts.size && !this.sections.size;
    }
    add(req = {}) {
      const first = this.empty;
      if (!req.part) this.all = true;
      else if (!req.section) this.parts.add(req.part);
      else {
        let s = this.sections.get(req.part);
        if (!s) this.sections.set(req.part, s = /* @__PURE__ */ new Set());
        s.add(req.section);
      }
      return first;
    }
    take() {
      const out = {
        all: this.all,
        parts: this.all ? [] : [...this.parts],
        sections: this.all ? [] : [...this.sections].filter(([part]) => !this.parts.has(part)).map(([part, ids]) => [part, [...ids]])
      };
      this.all = false;
      this.parts = /* @__PURE__ */ new Set();
      this.sections = /* @__PURE__ */ new Map();
      return out;
    }
  };
  var CLICKABLE = '[data-row-id], button, [role="button"], [role="treeitem"], [role="tab"], [role="checkbox"], a, summary';
  function clickKeyOf(el) {
    const t = el && typeof el.closest === "function" ? el.closest(CLICKABLE) : null;
    if (!t) return null;
    const rowEl = t.closest("[data-row-id]");
    const cls = [String(t.tagName || "").toLowerCase(), ...(typeof t.className === "string" ? t.className : "").split(/\s+/).filter((c) => c && !/^(is-|mod-|has-)/.test(c)).sort()].join(".");
    return { row: rowEl ? rowEl.getAttribute("data-row-id") : null, cls, text: String(t.textContent || "").replace(/\s+/g, " ").trim() };
  }
  function matchClickKey(cands, key) {
    const exact = cands.find((c) => c.key.row === key.row && c.key.cls === key.cls && c.key.text === key.text);
    if (exact) return exact.el;
    if (key.row !== null) {
      const sameRow = cands.filter((c) => c.key.row === key.row && c.key.cls === key.cls);
      return sameRow.length === 1 ? sameRow[0]?.el ?? null : null;
    }
    const loose2 = cands.filter((c) => c.key.row === null && c.key.cls === key.cls);
    const worded = loose2.filter((c) => c.key.text === key.text);
    if (worded.length) return worded[0]?.el ?? null;
    return loose2.length === 1 ? loose2[0]?.el ?? null : null;
  }
  var CLICK_CARRY_MS = 3e3;
  function contextHostWith(plugin, vault) {
    const app = plugin.app;
    const owner = plugin.manifest.id;
    const reg = contextRegistry(vault.version);
    const w = home();
    const tryClaim = () => {
      if (claimWinner(reg.owner, reg.candidates.keys()) !== owner) return;
      claim();
    };
    reg.candidates.set(owner, tryClaim);
    const onRelease = () => w.setTimeout(tryClaim, 0);
    w.addEventListener("icor-context:release", onRelease);
    let host = null;
    const claim = () => {
      const ItemView = kitObsidian()?.ItemView;
      if (!ItemView || typeof plugin.registerView !== "function") return;
      try {
        host = startHost(plugin, vault, reg, ItemView);
      } catch (e) {
        console.error("ICOR kit: Context could not start", e);
        host = null;
      }
    };
    if (owner === CONTEXT_CLAIM_ORDER[0]) tryClaim();
    else app.workspace.onLayoutReady(() => w.setTimeout(tryClaim, 0));
    plugin.register(() => {
      w.removeEventListener("icor-context:release", onRelease);
      if (reg.candidates.get(owner) === tryClaim) reg.candidates.delete(owner);
      if (host) {
        host.release();
        host = null;
      }
    });
  }
  function startHost(plugin, vault, reg, ItemView) {
    const app = plugin.app;
    const ws = app.workspace;
    const owner = plugin.manifest.id;
    const w = home();
    const ac = new AbortController();
    const views = /* @__PURE__ */ new Set();
    let target = null;
    let kept = false;
    let forced = null;
    let back = null;
    let scope = null;
    let released = false;
    const fronts = () => {
      const v = app.loadLocalStorage?.(FRONT_KEY);
      return v && typeof v === "object" ? v : {};
    };
    const remember = (viewType, part) => {
      const f = fronts();
      f[viewType] = part;
      app.saveLocalStorage?.(FRONT_KEY, f);
    };
    const isMain = (leaf) => {
      if (!leaf?.view) return false;
      const root = leaf.getRoot?.();
      return !!root && root !== ws.leftSplit && root !== ws.rightSplit;
    };
    const alive = (leaf) => !!leaf && !!leaf.view && !!leaf.getRoot?.() && (leaf.view.containerEl?.isConnected ?? true);
    const mainLeaf = () => {
      if (target && alive(target)) return target;
      const a = ws.activeLeaf;
      if (isMain(a)) return a;
      return ws.getMostRecentLeaf?.(ws.rootSplit) ?? null;
    };
    const ctxOf = (view) => {
      const leaf = mainLeaf();
      const v = leaf?.view ?? null;
      const file = v?.file ?? null;
      const fake = w.icorDailyNow;
      const now = typeof fake === "function" ? fake() : /* @__PURE__ */ new Date();
      const day = file && file.extension !== "canvas" ? vault.dateOf(file.path) : null;
      return {
        leaf,
        view: v,
        viewType: v?.getViewType?.() ?? "",
        file: file ? { path: file.path, basename: file.basename, extension: file.extension } : null,
        isDaily: !!day,
        date: day ?? vault.todayKey(now),
        mode: isMobileNow() ? "drawer" : "sidebar",
        width: view.contentEl.clientWidth || 340,
        now,
        kept
      };
    };
    const build = (view) => {
      const c = view.contentEl;
      c.textContent = "";
      c.classList.add("icor-context-host");
      const root = mk2(c, "section", "icor-context");
      root.setAttribute("aria-label", "Context");
      root.dataset.kitVersion = vault.version;
      root.dataset.host = owner;
      root.setAttribute("data-ink-plugin", "");
      const bar = mk2(root, "div", "icor-context__bar");
      mk2(bar, "div", "icor-context__segs");
      const pin = mk2(bar, "button", "clickable-icon icor-context__pin");
      pin.type = "button";
      pin.setAttribute("aria-pressed", "false");
      pin.setAttribute("aria-label", "Keep this context");
      kitObsidian()?.setTooltip?.(pin, "Keep this context (P)");
      drawIcon(pin, "pin");
      pin.addEventListener("click", () => setKept(!kept));
      mk2(root, "div", "icor-context__body");
      const foot = mk2(root, "div", "ik-hints ik-hints--bar icor-context__foot");
      foot.hidden = true;
      const live = mk2(root, "div", "icor-context__live");
      live.setAttribute("aria-live", "polite");
      live.setAttribute("role", "status");
      wire(view, root);
      view.root = root;
      return root;
    };
    const visible = (view) => shown2(view.containerEl) || isMobileNow();
    const followed = new FollowGate();
    const followingNow = () => ({ leaf: target, path: target?.view?.file?.path ?? "", kind: target?.view?.getViewType?.() ?? "" });
    const asked = new RefreshQueue();
    let frames = [];
    const dropFrames = () => {
      for (const f of frames) f.W.cancelAnimationFrame?.(f.id);
      frames = [];
    };
    const drawAll = (only) => {
      if (!only) {
        followed.drew(followingNow());
        asked.take();
        dropFrames();
      }
      for (const v of views) draw(v, only);
    };
    const flush = () => {
      dropFrames();
      const q = asked.take();
      if (released) return;
      if (q.all) {
        drawAll();
        return;
      }
      for (const part of q.parts) drawAll(part);
      for (const [part, ids] of q.sections) for (const id of ids) for (const v of views) drawSection(v, part, id);
    };
    const ask = (req = {}) => {
      asked.add(req);
      const wins = /* @__PURE__ */ new Set();
      for (const v of views) if (v.root?.isConnected) wins.add(winOf(v.root));
      if (frames.length && frames.every((f) => !f.W.closed && wins.has(f.W))) return;
      dropFrames();
      if (!wins.size || ![...wins].every((W) => typeof W.requestAnimationFrame === "function")) {
        flush();
        return;
      }
      for (const W of wins) frames.push({ W, id: W.requestAnimationFrame(() => flush()) });
    };
    const hold = new PressHold();
    const holdTimers = /* @__PURE__ */ new Map();
    let presses = 0;
    const press = (view, W) => {
      const n = ++presses;
      const had = holdTimers.get(view);
      if (had) had.W.clearTimeout(had.id);
      hold.press(view);
      holdTimers.set(view, { W, id: W.setTimeout(() => letGo(view), PRESS_HOLD_MS), press: n });
    };
    const letGo = (view, ofPress, drawOwed = true) => {
      const t = holdTimers.get(view);
      if (t && ofPress !== void 0 && t.press !== ofPress) return;
      if (t) t.W.clearTimeout(t.id);
      holdTimers.delete(view);
      const owed = hold.letGo(view);
      if (carry?.view === view && !carry.armed) carry = null;
      if (!owed || !drawOwed || !views.has(view)) return;
      if (owed.all) draw(view);
      else {
        for (const part of owed.parts) draw(view, part);
        for (const [part, ids] of owed.sections ?? []) for (const id of ids) drawSection(view, part, id);
      }
    };
    const wiredDocs = /* @__PURE__ */ new WeakSet();
    const listenFor = (doc) => {
      if (wiredDocs.has(doc)) return;
      wiredDocs.add(doc);
      const opt = { signal: ac.signal, capture: true };
      doc.addEventListener("pointerup", () => {
        for (const [view, t] of holdTimers) t.W.setTimeout(() => letGo(view, t.press), 0);
      }, opt);
      doc.addEventListener("pointercancel", () => {
        for (const view of [...holdTimers.keys()]) letGo(view);
      }, opt);
    };
    const owe = (view, only, section) => hold.owe(view, only, section);
    const inflight = /* @__PURE__ */ new Set();
    let carry = null;
    const clickWith = (el, mods) => {
      const W = el.ownerDocument.defaultView;
      if (!W || !mods) {
        el.click();
        return;
      }
      el.dispatchEvent(new W.MouseEvent("click", { bubbles: true, cancelable: true, view: W, button: 0, detail: 1, ...mods }));
    };
    const carryTo = (view, root, tree) => {
      const c = carry;
      if (!c || c.view !== view) return;
      carry = null;
      if (!c.armed || Date.now() > c.until) return;
      const cands = [...tree.querySelectorAll(CLICKABLE)].map((el) => ({ el, key: clickKeyOf(el) }));
      const to = matchClickKey(cands, c.key);
      if (to && root.contains(to)) clickWith(to, c.mods);
    };
    const draw = (view, only) => {
      if (released) return;
      if (owe(view, only)) return;
      const root = view.root?.isConnected ? view.root : build(view);
      if (!visible(view)) {
        view.dirty = true;
        return;
      }
      view.dirty = false;
      const ctx = ctxOf(view);
      root.dataset.mode = ctx.mode;
      root.classList.toggle("is-kept", kept);
      const list2 = partsFor(reg.parts.values(), ctx.viewType, ctx, reg.api);
      const ids = list2.map((p) => p.id);
      if (forced && forced.viewType !== ctx.viewType) forced = null;
      const f = forced ? forced.part : null;
      const frontId = frontPart(ids, fronts()[ctx.viewType], f);
      const front = list2.find((p) => p.id === frontId) ?? null;
      if (only && only !== frontId && root.dataset.front === frontId && root.dataset.view === ctx.viewType) return;
      wholeDraws.set(view, (wholeDraws.get(view) ?? 0) + 1);
      sectionsAfter.delete(view);
      drawBar(root, list2, front, ctx);
      const body = root.querySelector(".icor-context__body");
      const doc = docOf(root);
      const focused = root.contains(doc.activeElement) ? doc.activeElement : null;
      const focusId = focused?.closest("[data-row-id]")?.dataset.rowId;
      const focusInBody = !!focused && body.contains(focused);
      root.dataset.front = frontId ?? "";
      root.dataset.view = ctx.viewType;
      if (!front) {
        inflight.delete(view);
        drawEmpty(body, ctx);
        return;
      }
      let sec = body.querySelector(":scope > section[data-icor-context-part]");
      const samePart = sec?.dataset.icorContextPart === front.id;
      if (!sec || !samePart) {
        body.textContent = "";
        sec = mk2(body, "section", "icor-context__part");
        sec.dataset.icorContextPart = front.id;
        sec.dataset.owner = front.owner;
        sec.setAttribute("role", "tabpanel");
        sec.id = `icor-context-panel-${front.id}`;
        sec.setAttribute("aria-label", front.label);
      }
      const tree = newEl(doc, "div");
      tree.className = "icor-context__tree";
      tree.setAttribute("role", "tree");
      tree.setAttribute("aria-label", front.label);
      const paint = () => {
        if (!sec?.isConnected) return;
        if (owe(view)) return;
        const old = sec.querySelector(":scope > .icor-context__tree");
        if (old) old.replaceWith(tree);
        else sec.appendChild(tree);
        inflight.delete(view);
        roving(root);
        if (focusInBody) {
          const rows = items(root);
          const at = focusId && rows.find((r) => r.dataset.rowId === focusId) || rows[0];
          if (at) focusItem(root, at);
          else root.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__pin')?.focus();
        }
        hintsUpdate(root);
        carryTo(view, root, tree);
        const again = sectionsAfter.get(view);
        if (again?.size) {
          sectionsAfter.delete(view);
          for (const id of again) drawSection(view, front.id, id);
        }
      };
      let done;
      try {
        done = front.render(tree, ctx);
      } catch (e) {
        console.error(`ICOR kit: the Context part ${front.id} failed to draw`, e);
        done = void 0;
      }
      if (done && typeof done.then === "function") {
        const token = `${front.id}:${Date.now()}:${Math.random()}`;
        sec.dataset.token = token;
        inflight.add(view);
        if (!samePart || !sec.querySelector(":scope > .icor-context__tree") && !sec.querySelector(":scope > .icor-context__skel")) skeleton(sec);
        const timer = winOf(root).setTimeout(() => {
          if (sec?.isConnected && sec.dataset.token === token) {
            inflight.delete(view);
            if (sec.querySelector(".icor-context__skel")) failed(sec, view);
          }
        }, 1e4);
        void done.then(
          () => {
            winOf(root).clearTimeout(timer);
            if (sec?.dataset.token === token) {
              if (owe(view)) return;
              for (const k of sec.querySelectorAll(":scope > .icor-context__skel")) k.remove();
              paint();
            }
          },
          (e) => {
            winOf(root).clearTimeout(timer);
            console.error(`ICOR kit: the Context part ${front.id} failed to draw`, e);
            if (sec?.isConnected && sec.dataset.token === token) {
              inflight.delete(view);
              if (carry?.view === view && !carry.armed) carry = null;
              failed(sec, view);
            }
          }
        );
      } else paint();
    };
    const wholeDraws = /* @__PURE__ */ new WeakMap();
    const sectionsAfter = /* @__PURE__ */ new WeakMap();
    const sectionDraws = /* @__PURE__ */ new WeakMap();
    let sectionSeq = 0;
    const dayTree = (root) => {
      const sec = [...root.querySelector(".icor-context__body")?.children ?? []].find((c) => c.dataset.icorContextPart === CONTEXT_DAY_PART);
      return (sec ? [...sec.children].find((c) => c.classList.contains("icor-context__tree")) : void 0) ?? null;
    };
    const sectionIn = (tree, id) => [...tree.children].find((c) => c.dataset.icorSection === id) ?? null;
    const drawSection = (view, part, id) => {
      if (released) return;
      if (part !== CONTEXT_DAY_PART) {
        draw(view, part);
        return;
      }
      if (owe(view, part, id)) return;
      const root = view.root;
      if (!root?.isConnected) {
        draw(view, part);
        return;
      }
      if (!visible(view)) {
        view.dirty = true;
        return;
      }
      if (view.dirty) {
        draw(view);
        return;
      }
      if (root.dataset.front !== part) return;
      if (inflight.has(view)) {
        let s = sectionsAfter.get(view);
        if (!s) sectionsAfter.set(view, s = /* @__PURE__ */ new Set());
        s.add(id);
        return;
      }
      const entry = reg.day.get(id);
      const tree = dayTree(root);
      const old = tree ? sectionIn(tree, id) : null;
      const ctx = ctxOf(view);
      if (!entry || !tree || !old || !ctx.isDaily || old.dataset.date !== ctx.date || root.dataset.view !== ctx.viewType) {
        draw(view, part);
        return;
      }
      const doc = docOf(root);
      const sec = newEl(doc, "div");
      sec.className = "ids-section";
      sec.dataset.icorSection = entry.id;
      sec.dataset.owner = entry.owner;
      sec.dataset.part = entry.part;
      sec.dataset.date = ctx.date;
      const whole = wholeDraws.get(view) ?? 0;
      const token = ++sectionSeq;
      let tokens = sectionDraws.get(view);
      if (!tokens) sectionDraws.set(view, tokens = /* @__PURE__ */ new Map());
      tokens.set(id, token);
      const swap = () => {
        if (released || !views.has(view) || tokens?.get(id) !== token || (wholeDraws.get(view) ?? 0) !== whole) return;
        if (owe(view, part, id)) return;
        const treeNow = view.root?.isConnected ? dayTree(view.root) : null;
        const cur = treeNow ? sectionIn(treeNow, id) : null;
        if (!treeNow || !cur || !view.root) return;
        const r = view.root;
        const focused = cur.contains(doc.activeElement) ? doc.activeElement : null;
        const focusId = focused?.closest("[data-row-id]")?.dataset.rowId;
        sec.hidden = !sec.childElementCount;
        cur.replaceWith(sec);
        const kids = [...treeNow.children];
        const any = kids.some((c) => c.dataset.icorSection !== void 0 && !c.hidden);
        const note = kids.find((c) => c.dataset.icorSection === void 0 && c.classList.contains("ids-note"));
        if (any) note?.remove();
        else if (!note) mk2(treeNow, "div", "ids-note", "Nothing for this day yet.");
        roving(r);
        if (focused) {
          const rows = items(r);
          const at = focusId && rows.find((x) => x.dataset.rowId === focusId) || rows.find((x) => sec.contains(x)) || rows[0];
          if (at) focusItem(r, at);
          else r.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__pin')?.focus();
        }
        hintsUpdate(r);
      };
      let done;
      try {
        done = entry.render(sec, ctx);
      } catch (e) {
        console.error(`ICOR kit: the daily section ${id} failed to draw`, e);
        return;
      }
      if (done && typeof done.then === "function") void done.then(swap, (e) => {
        console.error(`ICOR kit: the daily section ${id} failed to draw`, e);
      });
      else swap();
    };
    const skeleton = (sec) => {
      sec.querySelector(":scope > .icor-context__tree")?.remove();
      for (const old of sec.querySelectorAll(":scope > .icor-context__skel")) old.remove();
      const s = mk2(sec, "div", "ids-skel icor-context__skel");
      s.setAttribute("aria-busy", "true");
      for (let i = 0; i < 4; i++) {
        const r = mk2(s, "div", "ids-skel__row");
        mk2(r, "span", "ik-skel ids-skel__c");
        mk2(r, "span", "ik-skel ids-skel__l").style.width = `${[72, 56, 64, 48][i % 4]}%`;
      }
    };
    const failed = (sec, view) => {
      sec.textContent = "";
      const n = mk2(sec, "div", "icor-context__failed");
      mk2(n, "span", "", "Couldn't load this");
      mk2(n, "span", "ids-sep", "·");
      const b = mk2(n, "button", "ids-link", "Try again");
      b.type = "button";
      b.addEventListener("click", () => draw(view));
    };
    const drawBar = (root, list2, front, ctx) => {
      const segs = root.querySelector(".icor-context__segs");
      const pin = root.querySelector(".icor-context__pin");
      segs.textContent = "";
      const mode = barFor(list2.length);
      segs.dataset.mode = mode;
      segs.removeAttribute("role");
      pin.hidden = mode === "none";
      pin.setAttribute("aria-pressed", String(kept));
      pin.classList.toggle("is-active", kept);
      pin.setAttribute("aria-label", kept ? "Follow the tab in front again" : "Keep this context");
      if (kept) {
        const title = front?.title?.(ctx) || front?.label2?.(ctx) || ctx.file?.basename || front?.label || "";
        mk2(segs, "span", "icor-context__label", `Kept · ${title}`);
        return;
      }
      if (mode === "label" && front) {
        let l = front.label;
        try {
          l = front.label2?.(ctx) || front.label;
        } catch (e) {
          kitQuiet(e);
        }
        mk2(segs, "span", "icor-context__label", l);
        return;
      }
      if (mode === "none") {
        const v = ctx.view;
        let name = "";
        try {
          name = subjectName(ctx.viewType, v?.getDisplayText?.());
        } catch (e) {
          kitQuiet(e);
        }
        if (name) mk2(segs, "span", "icor-context__label", name);
        return;
      }
      if (mode !== "segments") return;
      segmentedControl(segs, {
        id: "icor-context-parts",
        label: "Context parts",
        size: "sm",
        value: front?.id ?? null,
        controls: "icor-context-panel",
        options: list2.map((p) => ({ value: p.id, label: p.label, cls: "icor-context__seg" })),
        onChange: (id) => pick(ctx.viewType, id)
      });
    };
    const pick = (viewType, part, focus = false) => {
      forced = null;
      remember(viewType, part);
      drawAll();
      if (focus) {
        for (const v of views) if (v.root) winOf(v.root).requestAnimationFrame(() => {
          const r = items(v.root)[0];
          if (r) focusItem(v.root, r);
        });
      }
    };
    const drawEmpty = (body, ctx) => {
      body.textContent = "";
      const e = mk2(body, "div", "icor-context__empty");
      const ic = mk2(e, "span", "icor-context__empty-icon");
      ic.setAttribute("aria-hidden", "true");
      drawIcon(ic, CONTEXT_ICON);
      mk2(e, "div", "icor-context__empty-t", ctx.viewType ? `Nothing to show for ${emptyWords(ctx.viewType, viewKindOf(ctx.view))}` : "Nothing to show yet");
      mk2(e, "div", "icor-context__empty-l", "Context follows the tab you work in. Open a note, Focus, the Planner, Journal or a chat, and what belongs to it shows here.");
      const b = mk2(e, "button", "ik-btn ik-btn--ghost ik-btn--sm icor-context__empty-b", "Open today's note");
      b.type = "button";
      b.addEventListener("click", () => {
        app.commands?.executeCommandById?.("daily-notes");
      });
    };
    const items = (root) => [...root.querySelectorAll('.icor-context__body [role="treeitem"]')].filter(shown2);
    const roving = (root) => {
      const list2 = items(root);
      if (!list2.length) return;
      if (!list2.some((i) => i.tabIndex === 0)) {
        for (const i of list2) i.tabIndex = -1;
        const first = list2[0];
        if (first) first.tabIndex = 0;
      }
    };
    const focusItem = (root, el, quiet = false) => {
      if (!el) return;
      for (const i of root.querySelectorAll('[role="treeitem"][tabindex="0"]')) if (i !== el) i.tabIndex = -1;
      el.tabIndex = 0;
      const how = { preventScroll: true, focusVisible: !quiet };
      el.focus(how);
      el.scrollIntoView?.({ block: "nearest" });
    };
    const landing = (root) => {
      const list2 = items(root);
      return list2.find((r) => r.dataset.decision === "true") ?? list2.find((r) => r.dataset.landing === "true") ?? list2.find((r) => !r.dataset.head) ?? list2[0] ?? null;
    };
    const rowKey = (row, key) => {
      const ev = new CustomEvent("icor-daily:key", { detail: { key }, bubbles: true, cancelable: true });
      row.dispatchEvent(ev);
      return ev.defaultPrevented;
    };
    const partKey = (root, key) => {
      const id = root.dataset.front;
      const spec = id ? reg.parts.get(id) : void 0;
      const fn = spec?.keys?.[key];
      if (fn) {
        void fn();
        return true;
      }
      return false;
    };
    const onKey = (root, ev) => {
      const doc = docOf(root);
      const cur = doc.activeElement;
      if (!cur || !root.contains(cur) || cur.closest(".ids-menu")) return false;
      if (cur.matches('input, textarea, select, [contenteditable="true"]')) {
        if (ev.key === "Escape") {
          cur.blur();
          root.querySelector('[role="treeitem"][tabindex="0"]')?.focus();
          return true;
        }
        return false;
      }
      const list2 = items(root);
      const row = cur.closest('[role="treeitem"]');
      const at = row ? list2.indexOf(row) : -1;
      const mod = isMacNow() ? ev.metaKey : ev.ctrlKey;
      const key = ev.key;
      const isHead = row?.dataset.head === "part" || row?.dataset.head === "group";
      if (mod && key === "Enter") return row ? rowKey(row, "mod+enter") : false;
      if (ev.altKey || ev.metaKey || ev.ctrlKey) return false;
      if (key === "Escape") {
        goBack();
        return true;
      }
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
        if (!row) {
          const r = key === "ArrowUp" || key === "End" ? list2[list2.length - 1] : list2[0];
          focusItem(root, r);
          return true;
        }
        focusItem(root, list2[stepIndex(at, list2.length, key)]);
        return true;
      }
      if (key === "[" || key === "]") {
        const segs = [...root.querySelectorAll(".icor-context__seg")];
        const i = segs.findIndex((s) => s.getAttribute("aria-selected") === "true");
        const n = segmentStep(i, segs.length, key);
        if (n >= 0 && n !== i) segs[n]?.click();
        if (segs.length) winOf(root).requestAnimationFrame(() => {
          const r = landing(root);
          if (r) focusItem(root, r);
        });
        return true;
      }
      if (key === "p" || key === "P") {
        if (!row || !rowKey(row, "p")) setKept(!kept);
        return true;
      }
      if (key === "ContextMenu" || key === "F10" && ev.shiftKey || key === ".") return row ? rowKey(row, "menu") : false;
      if (ev.shiftKey && key !== "?") {
        if (/^[A-Z]$/.test(key) && row && rowKey(row, key.toLowerCase())) return true;
        return false;
      }
      if (!row) return false;
      if (isHead) {
        const expanded = row.getAttribute("aria-expanded") === "true";
        const toggle = (open) => {
          row.dispatchEvent(new CustomEvent("icor-daily:fold", { detail: { open }, cancelable: true }));
          winOf(root).requestAnimationFrame(() => focusItem(root, row));
        };
        if (key === "ArrowLeft") {
          if (expanded) toggle(false);
          else focusItem(root, row.parentElement?.closest(".ids-group, .ids-part")?.querySelector(":scope > [data-head]"));
          return true;
        }
        if (key === "ArrowRight") {
          if (!expanded) toggle(true);
          else focusItem(root, list2[at + 1]);
          return true;
        }
        if (key === "Enter" || key === " ") {
          if (!rowKey(row, "enter")) toggle(!expanded);
          return true;
        }
      }
      if (key === "ArrowLeft") {
        focusItem(root, row.closest(".ids-group")?.querySelector(":scope > .ids-group__head"));
        return true;
      }
      if (key === "ArrowRight") return true;
      if (key === "Enter" || key === " ") return rowKey(row, "enter");
      if (/^[a-z]$/i.test(key)) return rowKey(row, key.toLowerCase()) || partKey(root, key.toLowerCase());
      return false;
    };
    const KEYS = [
      [[], "ArrowUp"],
      [[], "ArrowDown"],
      [[], "ArrowLeft"],
      [[], "ArrowRight"],
      [[], "Home"],
      [[], "End"],
      [[], "Enter"],
      [[], " "],
      [[], "Escape"],
      [[], "."],
      [[], "["],
      [[], "]"],
      [[], "ContextMenu"],
      [["Shift"], "F10"],
      [["Mod"], "Enter"],
      ..."abcdefghijklmnopqrstuvwxyz".split("").map((k) => [[], k])
    ];
    const pushScope = (root) => {
      const S = kitObsidian()?.Scope;
      if (!S || !app.keymap || scope) return;
      const s = new S(app.scope);
      for (const [mods, key] of KEYS) s.register(mods, key, (ev) => onKey(root, ev) ? false : true);
      app.keymap.pushScope(s);
      scope = s;
    };
    const popScope = () => {
      if (scope && app.keymap) app.keymap.popScope(scope);
      scope = null;
    };
    const hintsUpdate = (root) => {
      const h = root.querySelector(".icor-context__foot");
      if (!h) return;
      const cur = docOf(root).activeElement;
      const inside = !!cur && root.contains(cur) && (!isMobileNow() || root.dataset.keys === "1");
      root.classList.toggle("has-focus", inside);
      h.hidden = !inside;
      if (!inside || !cur) return;
      const row = cur.closest('[role="treeitem"]');
      const pairs = row ? hintsFor(row.dataset.hints, row.dataset.head === "part" || row.dataset.head === "group", isMacNow(), 4) : [["↓", "rows"], ["[ ]", "parts"], ["esc", "back"]];
      h.textContent = "";
      for (const [k, l] of pairs.slice(0, 4)) {
        const s = mk2(h, "span", "ik-hint");
        mk2(s, "kbd", "ik-key ik-key--quiet", k);
        mk2(s, "span", "ik-hint__label", l);
      }
    };
    const wire = (view, root) => {
      const sig = { signal: ac.signal };
      const W = winOf(root);
      root.addEventListener("focusin", (ev) => {
        const item = ev.target.closest('[role="treeitem"]');
        if (item && root.contains(item)) {
          for (const i of root.querySelectorAll('[role="treeitem"][tabindex="0"]')) if (i !== item) i.tabIndex = -1;
          item.tabIndex = 0;
        }
        pushScope(root);
        hintsUpdate(root);
      }, sig);
      root.addEventListener("focusout", () => W.setTimeout(() => {
        if (!root.contains(docOf(root).activeElement)) popScope();
        hintsUpdate(root);
      }, 0), sig);
      root.addEventListener("pointerdown", () => {
        if (root.dataset.keys) {
          delete root.dataset.keys;
          hintsUpdate(root);
        }
      }, sig);
      root.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0 && ev.pointerType === "mouse") return;
        const doc = docOf(root);
        listenFor(doc);
        press(view, winOf(root));
        const key = inflight.has(view) ? clickKeyOf(ev.target) : null;
        carry = key ? { view, key, stale: root.querySelector(".icor-context__body .icor-context__tree"), armed: false, until: Date.now() + CLICK_CARRY_MS } : null;
      }, sig);
      root.addEventListener("click", (ev) => {
        const c = carry;
        if (!c || c.view !== view || !inflight.has(view) || !c.stale?.contains(ev.target)) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        c.armed = true;
        c.mods = { metaKey: ev.metaKey, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, altKey: ev.altKey, clientX: ev.clientX, clientY: ev.clientY };
        const target2 = ev.target;
        W.setTimeout(() => {
          if (carry === c) {
            carry = null;
            if (target2.isConnected) clickWith(target2, c.mods);
          }
        }, PRESS_HOLD_MS);
      }, { signal: ac.signal, capture: true });
      root.addEventListener("keydown", (ev) => {
        if (root.dataset.keys !== "1") {
          root.dataset.keys = "1";
          hintsUpdate(root);
        }
        if (ev.defaultPrevented || scope) return;
        if (onKey(root, ev)) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }, sig);
      root.addEventListener("icor-daily:changed", () => roving(root), sig);
      void view;
    };
    const contextLeaf = () => ws.getLeavesOfType(CONTEXT_VIEW_TYPE)[0] ?? null;
    const ensureLeaf = async () => {
      let leaf = contextLeaf();
      if (leaf) return leaf;
      leaf = placeLeaf();
      if (!leaf) return null;
      await leaf.setViewState?.({ type: CONTEXT_VIEW_TYPE, active: false });
      return leaf;
    };
    const placeLeaf = () => {
      const tray = ws.getLeavesOfType(TRAY).find((l) => l.getRoot?.() === ws.rightSplit);
      const parent = tray?.parent;
      if (tray && parent?.children && typeof ws.createLeafInParent === "function") {
        try {
          return ws.createLeafInParent(parent, parent.children.indexOf(tray) + 1);
        } catch (e) {
          kitQuiet(e);
        }
      }
      return ws.getRightLeaf?.(false) ?? null;
    };
    const isInFront = (leaf) => !!leaf?.view?.containerEl && shown2(leaf.view.containerEl) && !ws.rightSplit?.collapsed;
    const reveal = async (o) => {
      const leaf = await ensureLeaf();
      if (!leaf) return;
      const doc = mainWin()?.document;
      const active = doc?.activeElement;
      if (o.expand && ws.rightSplit?.collapsed) ws.rightSplit.expand?.();
      if (leaf.isDeferred) await leaf.loadIfDeferred?.();
      if (leaf.parent?.selectTab) leaf.parent.selectTab(leaf);
      else void ws.revealLeaf?.(leaf);
      if (active && active.isConnected && docOf(active).activeElement !== active) active.focus({ preventScroll: true });
    };
    const announce = (text) => {
      for (const v of views) {
        const live = v.root?.querySelector(".icor-context__live");
        if (!live) continue;
        live.textContent = "";
        winOf(live).setTimeout(() => {
          live.textContent = text;
        }, 30);
      }
    };
    const setKept = (on) => {
      kept = on;
      if (!on) {
        const a = ws.activeLeaf;
        if (isMain(a)) target = a;
      }
      drawAll();
    };
    const enter = async () => {
      const root = [...views].map((v) => v.root).find((r2) => r2 && shown2(r2));
      const doc = mainWin()?.document;
      if (root && doc && root.contains(doc.activeElement)) {
        goBack();
        return;
      }
      const leaf = mainLeaf();
      if (leaf) {
        const el = doc?.activeElement ?? null;
        const inLeaf = !!el && !!leaf.view?.containerEl?.contains(el);
        back = { leaf, el: inLeaf ? el : null, cursor: leaf.view?.editor?.getCursor?.() };
      }
      await reveal({ expand: true });
      const r = [...views].map((v) => v.root).find((x) => !!x && shown2(x));
      if (!r) return;
      for (const v of views) if (v.dirty) draw(v);
      winOf(r).requestAnimationFrame(() => {
        const at = landing(r);
        if (at) focusItem(r, at);
        else r.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__empty-b, .icor-context__pin')?.focus();
      });
    };
    const goBack = () => {
      const leaf = back?.leaf && alive(back.leaf) ? back.leaf : mainLeaf();
      if (!leaf) return;
      ws.setActiveLeaf?.(leaf, { focus: true });
      const v = leaf.view;
      if (back?.el?.isConnected) back.el.focus({ preventScroll: true });
      else if (v?.editor) {
        v.editor.focus();
        if (back?.cursor) v.editor.setCursor(back.cursor);
      } else {
        const c = v?.contentEl;
        const doc = c ? docOf(c) : null;
        if (c && doc && !c.contains(doc.activeElement)) {
          const at = c.querySelector('[aria-current="true"], [aria-selected="true"], .is-selected[tabindex], [tabindex="0"]');
          if (at) at.focus({ preventScroll: true });
          else {
            if (!c.hasAttribute("tabindex")) c.tabIndex = -1;
            c.focus({ preventScroll: true });
          }
        }
      }
      back = null;
    };
    const host = { draw, views, letGo };
    class ContextView extends ItemView {
      root;
      dirty;
      constructor(leaf) {
        super(leaf);
        this.navigation = false;
        this.icon = CONTEXT_ICON;
      }
      getViewType() {
        return CONTEXT_VIEW_TYPE;
      }
      getDisplayText() {
        return "Context";
      }
      getIcon() {
        return CONTEXT_ICON;
      }
      async onOpen() {
        host.views.add(this);
        this.root = build(this);
        host.draw(this);
      }
      async onClose() {
        host.views.delete(this);
        host.letGo(this, void 0, false);
        popScope();
        this.contentEl.textContent = "";
      }
      onResize() {
        if (this.dirty) host.draw(this);
      }
    }
    plugin.registerView(CONTEXT_VIEW_TYPE, (leaf) => new ContextView(leaf));
    reg.owner = owner;
    const follow = (leaf) => {
      if (kept) {
        if (target && !alive(target)) {
          kept = false;
          target = null;
        } else return;
      }
      const l = leaf ?? ws.activeLeaf;
      if (isMain(l)) target = l;
      else if (!target || !alive(target)) target = ws.getMostRecentLeaf?.(ws.rootSplit) ?? null;
      if (!followed.shouldDraw(followingNow())) return;
      drawAll();
    };
    plugin.registerEvent(ws.on("active-leaf-change", (l) => follow(l)));
    plugin.registerEvent(ws.on("file-open", () => follow()));
    plugin.registerEvent(ws.on("layout-change", () => {
      if (kept && target && !alive(target)) kept = false;
      if (target && !alive(target)) target = null;
      for (const v of views) if (v.dirty && visible(v)) draw(v);
      sweepReplaced();
    }));
    plugin.registerEvent(ws.on("css-change", () => drawAll()));
    plugin.registerEvent(ws.on("resize", () => {
      for (const v of views) if (v.dirty && visible(v)) draw(v);
    }));
    const onWin = (name, fn) => w.addEventListener(name, (ev) => {
      void fn(ev.detail ?? {});
    }, { signal: ac.signal });
    onWin("icor-context:refresh", (d) => {
      if (d.parts) {
        sweepReplaced();
        ask();
      } else if (typeof d.part === "string") ask({ part: d.part, section: typeof d.section === "string" && d.section ? d.section : void 0 });
      else ask();
    });
    onWin("icor-context:show", async (d) => {
      const part = typeof d.part === "string" ? d.part : "";
      const spec = reg.parts.get(part);
      const leaf = mainLeaf();
      const vt = leaf?.view?.getViewType?.() ?? "";
      if (spec) forced = { viewType: vt, part };
      const act = ws.activeLeaf;
      if (kept && d.open && isMain(act) && act?.view?.getViewType?.() === target?.view?.getViewType?.()) {
        kept = false;
        target = act;
      }
      if (kept) {
        drawAll();
        return;
      }
      const decision = openDecision({ trigger: d.open ? "click" : "refresh", autoOpen: contextAutoOpen(app), mobile: isMobileNow(), collapsed: !!ws.rightSplit?.collapsed, inFront: isInFront(contextLeaf()), noPage: !!d.noPage });
      if (decision.reveal || decision.expand) await reveal({ expand: decision.expand });
      drawAll();
      if (decision.announce && (decision.reveal || decision.expand)) {
        const v = [...views][0];
        const title = (typeof d.title === "string" ? d.title : "") || (spec && v ? spec.title?.(ctxOf(v)) ?? "" : "");
        if (title) announce(`Context: ${title}`);
      }
    });
    onWin("icor-context:enter", () => enter());
    const sweepReplaced = () => {
      if (!ws.layoutReady) return;
      if (ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length) for (const l of ws.getLeavesOfType(OLD_CONNECTIONS)) l.detach?.();
      for (const l of ws.getLeavesOfType(CONTEXT_VIEW_TYPE).slice(1)) l.detach?.();
      for (const spec of reg.parts.values()) for (const type of spec.replaces ?? []) {
        for (const l of ws.getLeavesOfType(type)) if (l.getRoot?.() === ws.rightSplit) l.detach?.();
      }
    };
    const migrate = async () => {
      const old = ws.getLeavesOfType(OLD_CONNECTIONS);
      const have = ws.getLeavesOfType(CONTEXT_VIEW_TYPE);
      if (!have.length && (old.length || app.loadLocalStorage?.(MIGRATED_KEY) !== "1")) {
        const leaf = placeLeaf();
        await leaf?.setViewState?.({ type: CONTEXT_VIEW_TYPE, active: false });
      }
      for (const l of old) l.detach?.();
      app.saveLocalStorage?.(MIGRATED_KEY, "1");
      sweepReplaced();
      target = mainLeaf();
      drawAll();
    };
    ws.onLayoutReady(() => {
      void migrate();
      w.setTimeout(() => {
        if (released) return;
        sweepReplaced();
        if (reg.lastPlace && !ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length) void ensureLeaf();
        reg.lastPlace = false;
        drawAll();
      }, 600);
    });
    plugin.addCommand({ id: "context-go", name: "Context: go to (and back)", icon: CONTEXT_ICON, callback: () => {
      void enter();
    } });
    plugin.addCommand({ id: "context-keep", name: "Context: keep this context or follow again", icon: "pin", callback: () => setKept(!kept) });
    plugin.addCommand({ id: "context-open", name: "Context: show in the sidebar", icon: CONTEXT_ICON, callback: () => {
      void reveal({ expand: true });
    } });
    return {
      release() {
        released = true;
        ac.abort();
        dropFrames();
        popScope();
        reg.lastPlace = ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length > 0;
        if (reg.owner === owner) reg.owner = null;
        app.commands?.removeCommand?.(`${owner}:context-go`);
        app.commands?.removeCommand?.(`${owner}:context-keep`);
        app.commands?.removeCommand?.(`${owner}:context-open`);
        w.setTimeout(() => fire("icor-context:release", { from: owner }), 0);
      }
    };
  }
  function contextSettingRow(container, app, toggleRow2) {
    const sub = "A click or Enter shows the item in Context, even when folded";
    const o = {
      name: "Open the sidebar when I select something",
      sub,
      info: "One value for every ICOR plugin on this device. Arrow keys never open the sidebar; with this off, Context still follows while it shows, and ⌘⇧J goes there.",
      desc: sub,
      value: contextAutoOpen(app),
      onChange: (v) => setContextAutoOpen(app, v)
    };
    if (toggleRow2) {
      toggleRow2(container, o);
      return;
    }
    const row = mk2(container, "label", "ik-set-row icor-context-setting");
    const box = mk2(row, "input");
    box.type = "checkbox";
    box.checked = o.value;
    box.addEventListener("change", () => o.onChange(box.checked));
    mk2(row, "span", "", o.name);
  }
  var contextEnter = () => fire("icor-context:enter");

  // kit/daily.ts
  var SIDE_PARTS = ["agenda", "focus", "journal"];
  var PART_TITLES = { agenda: "Agenda", focus: "Focus", journal: "Journal" };
  function foldOpen(rec, today, dflt, automatic = false) {
    if (!rec) return dflt;
    if (automatic && rec.day !== today) return dflt;
    return rec.open;
  }
  function landingRow(rows, last, today) {
    if (last && last.day === today && rows.some((r) => r.id === last.id)) return last.id;
    return rows.find((r) => r.decision)?.id ?? rows.find((r) => r.highlight)?.id ?? rows.find((r) => r.head)?.id ?? rows[0]?.id ?? null;
  }
  function isDailyName(basename, format, moment) {
    const f = format || "YYYY-MM-DD";
    if (moment) {
      const m = moment(basename, f, true);
      return m.isValid() ? m.format("YYYY-MM-DD") : null;
    }
    return f === "YYYY-MM-DD" && /^\d{4}-\d{2}-\d{2}$/.test(basename) ? basename : null;
  }
  var todayKey = (now = /* @__PURE__ */ new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  function newerKit(a, b) {
    const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
    for (let i = 0; i < 3; i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0);
    return 0;
  }
  var CLAIM_ORDER = ["icor-for-life-objects", "icor-for-life-planner", "icor-for-life-focus", "icor-for-life-journal"];
  function outranks(v, owner, cur) {
    if (!cur) return true;
    const d = newerKit(v, cur.version);
    if (d) return d > 0;
    const rank = (o) => {
      const i = CLAIM_ORDER.indexOf(o);
      return i < 0 ? CLAIM_ORDER.length : i;
    };
    return rank(owner) < rank(cur.owner);
  }
  function mk3(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var seq2 = 0;
  var uid2 = (what) => `ids-${what}-${Date.now().toString(36)}-${++seq2}`;
  var icon2 = (el, id) => drawIcon(el, id);
  var isMacNow2 = () => kitObsidian()?.Platform?.isMacOS ?? /Mac/.test(mainWin()?.navigator?.platform ?? "");
  function sideRow(parent, o) {
    const two2 = !!o.sub;
    const kind = o.kind ?? "task";
    const r = mk3(parent, "div", `ids-row ids-row--${kind}${two2 ? " is-two" : ""}${o.done ? " is-done" : ""}${o.past ? " is-past" : ""}${o.cls ? ` ${o.cls}` : ""}`);
    r.setAttribute("role", "treeitem");
    r.setAttribute("aria-level", parent.closest(".ids-group") ? "3" : "2");
    r.tabIndex = -1;
    r.dataset.rowId = o.id;
    if (o.decision) r.dataset.decision = "true";
    if (o.highlight) r.dataset.highlight = "true";
    if (o.path) r.dataset.path = o.path;
    if (o.hints) r.dataset.hints = o.hints;
    const actions = o.menu ? "Actions: press period" : "";
    const desc = [o.description, actions].filter(Boolean).join(". ");
    if (desc) r.setAttribute("aria-description", desc);
    if (o.time !== void 0) mk3(r, "span", "ids-tm", o.time);
    const g = o.glyph ?? (kind === "task" ? o.done ? "done" : "open" : "none");
    if (typeof g === "string" && WORK_STATES.includes(g)) {
      const st = mk3(r, "span", `ids-st is-${g}${g === "done" ? " is-done" : ""}`);
      st.setAttribute("aria-hidden", "true");
      kitStatus(st, g);
      if (o.onGlyph) st.addEventListener("click", (ev) => {
        ev.stopPropagation();
        o.onGlyph?.();
      });
    } else if (g === "quote") {
      mk3(r, "span", "ids-q", "“").setAttribute("aria-hidden", "true");
    } else if (typeof g === "object") {
      const gi = mk3(r, "span", "ids-gi");
      gi.setAttribute("aria-hidden", "true");
      icon2(gi, g.icon);
    }
    const main = mk3(r, "span", "ids-row__main");
    mk3(main, "span", "ids-row__t", o.title);
    if (o.sub) {
      const sub = mk3(main, "span", "ids-row__sub");
      if (o.subIcon) icon2(mk3(sub, "span", "ids-si"), o.subIcon);
      if (typeof o.sub === "string") sub.appendChild(docOf(sub).createTextNode(o.sub));
      else o.sub(sub);
    }
    if (o.action && o.menu) {
      const b = mk3(r, "button", "ik-btn ik-btn--sm ids-act");
      b.type = "button";
      b.tabIndex = -1;
      b.appendChild(docOf(b).createTextNode(o.action));
      icon2(mk3(b, "span", "ids-act__cv"), "chevron-down");
      b.setAttribute("aria-haspopup", "menu");
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        sideMenu(r, o.menu?.() ?? { items: [] });
      });
    } else if (o.meta || o.metaIcon) {
      const m = mk3(r, "span", `ids-row__m${o.hover?.length ? " ids-hide-on-hover" : ""}`);
      if (o.metaIcon) icon2(mk3(m, "span", "ids-mi"), o.metaIcon);
      if (o.meta) m.appendChild(docOf(m).createTextNode(o.meta));
    }
    if (o.hover?.length && !(o.action && o.menu)) {
      const h = mk3(r, "span", "ids-hov");
      for (const a of o.hover) {
        const b = mk3(h, "button", "clickable-icon ids-hov__b");
        b.type = "button";
        b.tabIndex = -1;
        b.setAttribute("aria-label", a.label);
        kitObsidian()?.setTooltip?.(b, a.label);
        icon2(b, a.icon);
        b.addEventListener("click", (ev) => {
          ev.stopPropagation();
          a.run(ev);
        });
      }
    }
    if (o.onOpen) {
      r.classList.add("is-clickable");
      r.addEventListener("click", (ev) => o.onOpen?.(ev));
    }
    r.addEventListener("icor-daily:key", (ev) => {
      const key = ev.detail?.key;
      if (key === "menu" && o.menu) {
        ev.preventDefault();
        sideMenu(r, o.menu());
        return;
      }
      if (key === "enter" && o.onOpen) {
        ev.preventDefault();
        o.onOpen(new KeyboardEvent("keydown", { key: "Enter" }));
        return;
      }
      const k = key ? o.keys?.[key] : void 0;
      if (k) {
        ev.preventDefault();
        k();
      }
    });
    return r;
  }
  var localFolds = () => ({
    get: (id) => {
      try {
        const v = JSON.parse(mainWin()?.localStorage?.getItem(`icor-daily:fold:${id}`) ?? "null");
        return v ?? void 0;
      } catch {
        return void 0;
      }
    },
    set: (id, rec) => {
      try {
        mainWin()?.localStorage?.setItem(`icor-daily:fold:${id}`, JSON.stringify(rec));
      } catch (e) {
        kitQuiet(e);
      }
    }
  });
  function sideGroup(parent, o) {
    const store = o.store ?? localFolds();
    const today = todayKey(o.ctx?.now);
    const automatic = typeof o.open === "function";
    const dflt = typeof o.open === "function" ? o.open() : o.open !== false;
    let open = foldOpen(store.get(o.id), today, dflt, automatic);
    let pending = false;
    if (!open && automatic && o.ctx?.held.has(o.id)) {
      open = true;
      pending = true;
    }
    const g = mk3(parent, "div", `ids-group${open ? "" : " is-folded"}`);
    g.dataset.groupId = o.id;
    if (o.dock) g.dataset.dock = o.dock;
    const head = mk3(g, "div", "ids-group__head");
    const rowsId = uid2(`g-${o.id}`);
    head.setAttribute("role", "treeitem");
    head.setAttribute("aria-level", "2");
    head.setAttribute("aria-expanded", String(open));
    head.setAttribute("aria-controls", rowsId);
    head.tabIndex = -1;
    head.dataset.head = "group";
    head.dataset.rowId = `group:${o.id}`;
    const cv = mk3(head, "span", "ids-cv");
    icon2(cv, "chevron-down");
    if (o.icon) icon2(mk3(head, "span", "ids-gi"), o.icon);
    mk3(head, "span", "ids-group__t", o.title);
    if (o.count !== void 0 && o.count !== "") mk3(head, "span", "ids-group__ct", String(o.count));
    const note = o.foldedNote ? mk3(head, "span", "ids-group__note", o.foldedNote) : null;
    if (o.action) {
      const b = mk3(head, "button", "ik-btn ik-btn--sm ids-group__act");
      b.type = "button";
      b.tabIndex = -1;
      b.textContent = o.action.label;
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        o.action?.run();
      });
    } else if (o.end) mk3(head, "span", "ids-group__end", o.end);
    const rows = mk3(g, "div", "ids-group__rows");
    rows.id = rowsId;
    rows.setAttribute("role", "group");
    const set = (v, remember) => {
      open = v;
      g.classList.toggle("is-folded", !v);
      head.setAttribute("aria-expanded", String(v));
      if (note) note.hidden = v;
      if (remember) store.set(o.id, { open: v, day: today });
      g.dispatchEvent(new CustomEvent("icor-daily:changed", { bubbles: true }));
    };
    if (note) note.hidden = open;
    head.addEventListener("click", () => set(!open, true));
    head.addEventListener("icor-daily:fold", (ev) => {
      ev.preventDefault();
      set(ev.detail.open, true);
    });
    if (pending) {
      const later = () => {
        if (!g.matches(":hover") && !g.contains(docOf(g).activeElement)) set(false, false);
      };
      g.addEventListener("pointerleave", later);
      g.addEventListener("focusout", () => winOf(g).setTimeout(later, 0));
    }
    return { el: g, rows, open };
  }
  function sideNote(parent, text) {
    const n = mk3(parent, "div", "ids-note");
    if (typeof text === "string") n.textContent = text;
    else text(n);
    return n;
  }
  function sideSkeleton(parent, o = {}) {
    const s = mk3(parent, "div", "ids-skel");
    s.setAttribute("aria-busy", "true");
    if (o.card) mk3(s, "div", "ik-skel ik-skel--card ids-skel__card");
    for (let i = 0; i < (o.rows ?? 3); i++) {
      const r = mk3(s, "div", "ids-skel__row");
      mk3(r, "span", "ik-skel ids-skel__c");
      mk3(r, "span", "ik-skel ids-skel__l").style.width = `${[72, 56, 64, 48][i % 4]}%`;
    }
    return s;
  }
  var openMenu = null;
  function sideMenu(row, m) {
    openMenu?.close(false);
    const panel = row.closest(".icor-context, .ids-panel, .icor-agenda");
    if (!panel || !m.items.length) return null;
    const doc = docOf(row);
    const el = mk3(panel, "div", "ids-menu");
    el.setAttribute("role", "menu");
    if (m.title) el.setAttribute("aria-label", m.title);
    if (m.title) mk3(el, "div", "ids-menu__label", m.title);
    const items = [];
    const keyed = /* @__PURE__ */ new Map();
    for (const it of m.items) {
      if (it.sep) {
        mk3(el, "div", "ids-menu__sep").setAttribute("role", "separator");
        continue;
      }
      if (it.title) {
        mk3(el, "div", "ids-menu__label", it.title);
        continue;
      }
      const i = mk3(el, "div", "ids-menu__item");
      i.setAttribute("role", "menuitem");
      i.tabIndex = -1;
      if (it.icon) icon2(mk3(i, "span", "ids-menu__icon"), it.icon);
      mk3(i, "span", "ids-menu__t", it.label ?? "");
      if (it.hint) mk3(i, "span", "ids-menu__hint", it.hint);
      if (it.key) {
        const k = mk3(i, "kbd", "ik-key ik-key--bare ids-menu__key", it.key === "mod+enter" ? isMacNow2() ? "⌘↵" : "Ctrl+↵" : it.key.toUpperCase());
        k.setAttribute("aria-hidden", "true");
        keyed.set(it.key.toLowerCase(), it);
      }
      i.addEventListener("click", (ev) => {
        ev.stopPropagation();
        run(it);
      });
      i.addEventListener("pointermove", () => i.focus({ preventScroll: true }));
      items.push(i);
    }
    const pr = panel.getBoundingClientRect(), rr = row.getBoundingClientRect();
    const h = el.offsetHeight || 260;
    const below = rr.bottom + 4 - pr.top;
    const top = below + h <= pr.height - 8 ? below : Math.max(8, rr.top - pr.top - h - 4);
    el.style.top = `${Math.round(top)}px`;
    const close = (back = true) => {
      el.remove();
      doc.removeEventListener("pointerdown", outside2, true);
      if (openMenu?.el === el) openMenu = null;
      if (back && row.isConnected) row.focus();
    };
    const run = (it) => {
      close(true);
      void it.run?.();
    };
    const outside2 = (ev) => {
      if (!el.contains(ev.target)) close(false);
    };
    doc.addEventListener("pointerdown", outside2, true);
    el.addEventListener("keydown", (ev) => {
      const at = items.indexOf(doc.activeElement);
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp" || ev.key === "Home" || ev.key === "End") {
        items[stepIndex(at < 0 ? -1 : at, items.length, at < 0 && ev.key === "ArrowDown" ? "Home" : ev.key)]?.focus();
      } else if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey) && keyed.has("mod+enter")) run(keyed.get("mod+enter"));
      else if (ev.key === "Enter" || ev.key === " ") {
        const it = m.items.filter((x) => !x.sep && !x.title)[at];
        if (it) run(it);
      } else if (ev.key === "Escape") close(true);
      else if (ev.key === "Tab") close(false);
      else if (!ev.metaKey && !ev.ctrlKey && !ev.altKey && keyed.has(ev.key.toLowerCase())) run(keyed.get(ev.key.toLowerCase()));
      else return;
      ev.preventDefault();
      ev.stopPropagation();
    });
    openMenu = { el, row, close };
    items[0]?.focus();
    return el;
  }
  var undoHome = () => kitHome();
  var sideUndo = () => {
    const u = undoHome().icorDailyUndo;
    undoHome().icorDailyUndo = null;
    if (u) {
      void u();
      return true;
    }
    return false;
  };
  function sideToast(near, text, undo) {
    const doc = docOf(near);
    doc.querySelectorAll(".ids-toast").forEach((t2) => t2.remove());
    const t = mk3(doc.body, "div", "ik-toast--quiet ids-toast");
    t.setAttribute("role", "status");
    mk3(t, "span", "ids-toast__t", text);
    undoHome().icorDailyUndo = undo ?? null;
    if (undo) {
      const b = mk3(t, "button", "ids-toast__undo");
      b.type = "button";
      b.textContent = "Undo";
      b.addEventListener("click", () => {
        t.remove();
        if (undoHome().icorDailyUndo === undo) undoHome().icorDailyUndo = null;
        void undo();
      });
    }
    winOf(near).setTimeout(() => t.remove(), 6e3);
    return t;
  }
  var WORK_STATES = ["captured", "open", "started", "paused", "done", "logged", "dropped"];
  var RING = ["circle", { cx: "7", cy: "7", r: "5.25", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }];
  var STATUS_SHAPES = {
    captured: [RING, ["circle", { cx: "7", cy: "7", r: "1.6", fill: "currentColor" }]],
    open: [RING],
    started: [["circle", { ...RING[1], opacity: ".35" }], ["path", { d: "M7 1.75A5.25 5.25 0 0 1 11.55 9.63", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round" }]],
    paused: [["circle", { ...RING[1], "stroke-dasharray": "2.2 2.2" }]],
    done: [RING, ["path", { d: "M4.6 7.2 6.3 8.9 9.5 5.4", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]],
    dropped: [RING, ["path", { d: "M3.4 10.6 10.6 3.4", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" }]],
    /** Done and reviewed (kit 1.8.0): the same tick, in the quiet text colour (--ik-state-logged). */
    logged: [RING, ["path", { d: "M4.6 7.2 6.3 8.9 9.5 5.4", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]]
  };
  var STATUS_LABELS = { captured: "Captured", open: "Planned", started: "Started", paused: "Paused", done: "Done", logged: "Done and reviewed", dropped: "Dropped" };
  function kitStatus(el, state, title) {
    const doc = docOf(el);
    const NS = "http://www.w3.org/2000/svg";
    const s = WORK_STATES.includes(state) ? state : "open";
    const svg = doc.createElementNS(NS, "svg");
    svg.setAttribute("class", `ik-status ik-status--${s}`);
    svg.setAttribute("viewBox", "0 0 14 14");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    if (title) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", title);
    } else svg.setAttribute("aria-hidden", "true");
    for (const [tag, attrs] of STATUS_SHAPES[s]) {
      const e = doc.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      svg.appendChild(e);
    }
    el.appendChild(svg);
    return svg;
  }
  var kitRow = sideRow;
  var kitGroup = sideGroup;
  var kitNote = sideNote;
  var kitSkeleton = sideSkeleton;
  var kitMenu = sideMenu;
  var kitToast = sideToast;
  var kitUndo = sideUndo;
  function dailyDateOfWith(appIn, vault) {
    const app = appIn;
    return (path) => {
      const f = app.vault.getAbstractFileByPath(path);
      if (!f || !f.basename || f.extension && f.extension !== "md") return null;
      const folder = vault.dailyFolder(app);
      const inFolder = !folder || f.path.startsWith(`${folder}/`);
      const moment = mainWin()?.moment ?? null;
      const format = vault.dailyFormat(app);
      const rel = folder && f.path.startsWith(`${folder}/`) ? f.path.slice(folder.length + 1).replace(/\.md$/, "") : f.basename;
      const byName = inFolder ? isDailyName(format && format.includes("/") ? rel : f.basename, format, moment) : null;
      if (byName) return byName;
      if (vault.typeOf(app, f.path) === "scratchpad") {
        const d = app.metadataCache.getFileCache(f)?.frontmatter?.date;
        if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}/.test(d)) return d.slice(0, 10);
        return isDailyName(f.basename.slice(0, 10), "YYYY-MM-DD", null);
      }
      return null;
    };
  }
  var DAY_PART = CONTEXT_DAY_PART;
  var DAY_ORDER = { focus: 0, journal: 1 };
  function ensureDayPart(version) {
    const reg = contextRegistry(version);
    if (reg.parts.has(DAY_PART)) return;
    reg.part({
      id: DAY_PART,
      owner: "icor-kit",
      label: "Day",
      views: ["markdown"],
      order: 10,
      applies: (ctx) => ctx.isDaily && reg.day.size > 0,
      label2: (ctx) => ctx.date ? `Day · ${ctx.date}` : "Day",
      render: (el, ctx) => {
        const list2 = [...reg.day.values()].sort((a, b) => (DAY_ORDER[a.part] ?? 9) - (DAY_ORDER[b.part] ?? 9) || a.order - b.order);
        const waits = [];
        for (const s of list2) {
          const sec = mk3(el, "div", "ids-section");
          sec.dataset.icorSection = s.id;
          sec.dataset.owner = s.owner;
          sec.dataset.part = s.part;
          sec.dataset.date = ctx.date;
          try {
            const done = s.render(sec, ctx);
            if (done && typeof done.then === "function") waits.push(done.then(() => {
              sec.hidden = !sec.childElementCount;
            }, (e) => {
              console.error(`ICOR kit: the daily section ${s.id} failed to draw`, e);
            }));
            else sec.hidden = !sec.childElementCount;
          } catch (e) {
            console.error(`ICOR kit: the daily section ${s.id} failed to draw`, e);
          }
        }
        if (waits.length) return Promise.all(waits).then(() => {
          if (![...el.children].some((c) => !c.hidden)) sideNote(el, "Nothing for this day yet.");
        });
        if (![...el.children].some((c) => !c.hidden)) sideNote(el, "Nothing for this day yet.");
        return void 0;
      }
    });
  }
  function dailySideWith(plugin, vault) {
    const version = vault.version;
    const owner = plugin.manifest.id;
    const dateOf = dailyDateOfWith(plugin.app, vault);
    const reg = contextRegistry(version);
    const sideCtx = (ctx, el) => {
      const held = /* @__PURE__ */ new Set();
      for (const g of el.querySelectorAll(".ids-group")) if (g.matches(":hover") || g.contains(docOf(g).activeElement)) held.add(g.dataset.groupId ?? "");
      return { date: ctx.date, isToday: ctx.date === todayKey(ctx.now), mode: ctx.mode === "drawer" ? "phone" : "column", now: ctx.now, path: ctx.file?.path ?? "", held };
    };
    const refreshOf = (section) => () => {
      try {
        mainWin()?.dispatchEvent(new CustomEvent("icor-context:refresh", { detail: { part: DAY_PART, section } }));
      } catch (e) {
        kitQuiet(e);
      }
    };
    return {
      dateOf,
      start() {
      },
      section(spec) {
        if (spec.part === "agenda") return { refresh() {
        }, dispose() {
        } };
        reg.day.set(spec.id, { id: spec.id, part: spec.part, order: spec.order, owner, render: (el, ctx) => spec.render(el, sideCtx(ctx, el)) });
        ensureDayPart(version);
        const refresh = refreshOf(spec.id);
        refresh();
        const dispose = () => {
          if (!reg.day.has(spec.id)) return;
          reg.day.delete(spec.id);
          if (!reg.day.size) reg.parts.delete(DAY_PART);
          try {
            mainWin()?.dispatchEvent(new CustomEvent("icor-context:refresh", { detail: { parts: true } }));
          } catch (e) {
            kitQuiet(e);
          }
        };
        plugin.register(dispose);
        return { refresh, dispose };
      }
    };
  }

  // kit/avatar.ts
  var IMAGE_FIELD = "image";
  var AVATAR_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp", "avif", "svg", "bmp"];
  var AVATAR_SHAPES = { person: "round", company: "square" };
  var asWritten = (t) => {
    try {
      return decodeURI(t);
    } catch {
      return t;
    }
  };
  function imageLinkOf(value) {
    const v = Array.isArray(value) ? value.find((x) => typeof x === "string" && !!x.trim()) : value;
    if (typeof v !== "string") return null;
    let s = v.trim();
    if (!s) return null;
    const wiki = /^!?\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/.exec(s);
    const md = /^!?\[[^\]]*\]\(<?([^)>]+)>?\)$/.exec(s);
    if (wiki) s = (wiki[1] ?? "").trim();
    else if (md) s = asWritten((md[1] ?? "").trim());
    if (/^[a-z]+:\/\//i.test(s)) return null;
    const ext = /\.([a-z0-9]+)$/i.exec(s)?.[1]?.toLowerCase();
    return ext && AVATAR_EXTENSIONS.includes(ext) ? s : null;
  }
  function avatarShapeIn(schema, type) {
    for (let t = type ?? void 0, depth = 0; t && depth < 10; depth++) {
      const own = AVATAR_SHAPES[t];
      if (own) return own;
      t = schema.types?.[t]?.extends;
    }
    return null;
  }
  function avatarRadius(size) {
    const at = { 16: 4, 20: 5, 24: 6, 28: 7, 40: 10 };
    return at[size] ?? Math.max(3, Math.round(size / 4));
  }
  function avatarFile(app, file) {
    if (!file?.path) return null;
    const a = app;
    const link2 = imageLinkOf(a.metadataCache?.getFileCache?.(file)?.frontmatter?.[IMAGE_FIELD]);
    if (!link2) return null;
    const f = a.metadataCache?.getFirstLinkpathDest?.(link2, file.path) ?? null;
    const ext = (f?.extension ?? /\.([a-z0-9]+)$/i.exec(f?.path ?? "")?.[1] ?? "").toLowerCase();
    return f && AVATAR_EXTENSIONS.includes(ext) ? f : null;
  }
  function avatarSrc(app, file) {
    const f = avatarFile(app, file);
    return f ? app.vault?.getResourcePath?.(f) ?? null : null;
  }

  // kit/nav.ts
  var NAV_VIEW_TYPE = "icor-app-nav";
  var NAV_CHANGED = "icor:nav-changed";
  var STATES = ["working", "needs-you", "stopped"];
  var DOTS = ["filled", "ring", "marker"];
  var SESSION_STATES = ["working", "needs-you", "stopped", "failed"];
  var NAV_KIND = { main: "main", nested: "nested", room: "room" };
  var KINDS = Object.values(NAV_KIND);
  var isObj = (x) => !!x && typeof x === "object";
  var optStr = (x) => x === void 0 || x === null || typeof x === "string";
  var optIn = (x, list2) => x === void 0 || x === null || typeof x === "string" && list2.includes(x);
  var optList = (x, ok) => x === void 0 || x === null || Array.isArray(x) && x.every(ok);
  function navMatchOk(x) {
    return isObj(x) && typeof x.viewType === "string" && !!x.viewType && isObj(x.state) && Object.values(x.state).every((v) => v === null || typeof v === "string");
  }
  function navSessionOk(x) {
    return isObj(x) && typeof x.id === "string" && !!x.id && typeof x.name === "string" && typeof x.open === "function" && typeof x.kind === "string" && KINDS.includes(x.kind) && optIn(x.state, SESSION_STATES) && (x.updatedAt === void 0 || x.updatedAt === null || typeof x.updatedAt === "number" && Number.isFinite(x.updatedAt)) && optList(x.bots, (b) => typeof b === "string") && (x.match === void 0 || x.match === null || navMatchOk(x.match));
  }
  function navChildOk(x) {
    return isObj(x) && typeof x.id === "string" && !!x.id && typeof x.label === "string" && typeof x.open === "function" && optStr(x.face) && optStr(x.faceIcon) && optStr(x.faceSrc) && optStr(x.icon) && optIn(x.state, STATES) && optList(x.sessions, navSessionOk);
  }
  function navItemOk(x) {
    if (!isObj(x) || typeof x.open !== "function") return false;
    if (!optStr(x.meta) || !optStr(x.metaLabel) || !optIn(x.state, STATES) || !optIn(x.dot, DOTS)) return false;
    if (x.children !== void 0 && x.children !== null && (!Array.isArray(x.children) || !x.children.every(navChildOk))) return false;
    if (!optList(x.rooms, navSessionOk)) return false;
    return true;
  }
  function navItemOf(app, pluginId, place) {
    try {
      const plugins = isObj(app) && isObj(app.plugins) ? app.plugins : null;
      const all = plugins && isObj(plugins.plugins) ? plugins.plugins : null;
      const p = all ? all[pluginId] : null;
      const api = isObj(p) && isObj(p.api) ? p.api : null;
      if (!api || typeof api.navItem !== "function") return null;
      const item = api.navItem(place);
      return navItemOk(item) ? item : null;
    } catch {
      return null;
    }
  }
  function navChanged(app, pluginId) {
    try {
      const ws = isObj(app) && isObj(app.workspace) ? app.workspace : null;
      if (ws && typeof ws.trigger === "function") ws.trigger(NAV_CHANGED, pluginId);
    } catch (e) {
      kitQuiet(e);
    }
  }
  function appNavOpen(app) {
    try {
      const ws = isObj(app) && isObj(app.workspace) ? app.workspace : null;
      return !!ws && typeof ws.getLeavesOfType === "function" && ws.getLeavesOfType(NAV_VIEW_TYPE).length > 0;
    } catch {
      return false;
    }
  }
  var NAV_SESSIONS_SHOWN = 5;
  function navSessionsOrdered(list2) {
    const at = (s) => typeof s.updatedAt === "number" && Number.isFinite(s.updatedAt) ? s.updatedAt : -Infinity;
    const src = list2 ?? [];
    return [...src].sort((a, b) => {
      const ma = a.kind === "main" ? 0 : 1, mb = b.kind === "main" ? 0 : 1;
      if (ma !== mb) return ma - mb;
      const d = at(b) - at(a);
      if (d) return d > 0 ? 1 : -1;
      return String(a.name).localeCompare(String(b.name));
    });
  }
  function navSessionsShown(list2, o = {}) {
    const max = typeof o.max === "number" && o.max >= 0 ? o.max : NAV_SESSIONS_SHOWN;
    const keep = new Set((o.keep ?? []).filter((k) => typeof k === "string"));
    const shown3 = [], more = [];
    let others = 0;
    for (const s of navSessionsOrdered(list2)) {
      if (s.kind === "main") {
        shown3.push(s);
        continue;
      }
      if (others < max) {
        shown3.push(s);
        others += 1;
        continue;
      }
      (keep.has(s.id) ? shown3 : more).push(s);
    }
    return { shown: shown3, more };
  }
  function navMarkerSession(item) {
    if (!item) return null;
    for (const c of Array.isArray(item.children) ? item.children : []) {
      for (const s of navSessionsOrdered(c.sessions)) if (s.state === "needs-you") return s.id;
    }
    for (const r of navSessionsOrdered(item.rooms)) if (r.state === "needs-you") return r.id;
    return null;
  }
  function navSessionMatches(s, viewType, state) {
    const m = s && s.match;
    if (!m || m.viewType !== viewType) return false;
    const st = isObj(state) ? state : {};
    for (const [k, v] of Object.entries(m.state)) {
      const have = st[k];
      if (v === null ? have !== void 0 && have !== null && have !== "" : have !== v) return false;
    }
    return true;
  }
  function navSessionOf(item, viewType, state) {
    if (!item || !viewType) return null;
    for (const c of Array.isArray(item.children) ? item.children : []) {
      for (const s of Array.isArray(c.sessions) ? c.sessions : []) if (navSessionMatches(s, viewType, state)) return { child: c.id, session: s.id };
    }
    for (const r of Array.isArray(item.rooms) ? item.rooms : []) if (navSessionMatches(r, viewType, state)) return { child: null, session: r.id };
    return null;
  }
  function navStateOfAll(states) {
    let working = false;
    for (const s of states) {
      if (s === "needs-you") return "needs-you";
      if (s === "working") working = true;
    }
    return working ? "working" : null;
  }

  // kit/fresh.ts
  var SMALL_WORDS = /* @__PURE__ */ new Set([
    "a",
    "an",
    "the",
    "and",
    "or",
    "but",
    "nor",
    "so",
    "to",
    "of",
    "in",
    "on",
    "at",
    "for",
    "with",
    "about",
    "from",
    "by",
    "as",
    "into",
    "onto",
    "over",
    "under",
    "after",
    "before",
    "between",
    "through",
    "without",
    "than",
    "then",
    "if",
    "via",
    "per",
    "vs",
    "my",
    "your",
    "our",
    "his",
    "her",
    "their",
    "its",
    "this",
    "that",
    "these",
    "those",
    "is",
    "are",
    "was",
    "were",
    "be",
    "der",
    "die",
    "das",
    "den",
    "dem",
    "des",
    "ein",
    "eine",
    "einen",
    "einem",
    "einer",
    "und",
    "oder",
    "mit",
    "im",
    "am",
    "zu",
    "zum",
    "zur",
    "von",
    "vom",
    "für",
    "fur",
    "auf",
    "über",
    "uber",
    "nach",
    "vor",
    "bei",
    "aus",
    "mein",
    "meine"
  ]);
  function slugify(title, maxWords = 6, maxLength = 60) {
    const words = String(title ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);
    const out = [];
    for (const w of words) {
      if (out.length >= maxWords) break;
      if (!out.length && w.length > maxLength) {
        out.push(w.slice(0, maxLength));
        break;
      }
      if (out.length && out.join("-").length + 1 + w.length > maxLength) break;
      out.push(w);
    }
    while (out.length > 1 && SMALL_WORDS.has(out.at(-1) ?? "")) out.pop();
    return out.join("-");
  }
  function safeName(title) {
    return String(title ?? "").replace(/[[\]#^|\\/:*?"<>]/g, " ").replace(/\s+/g, " ").trim().replace(/^[.\s]+|[.\s]+$/g, "");
  }
  function untitledName(noun, taken) {
    const base = `Untitled ${String(noun || "note").toLowerCase()}`;
    if (!taken(base)) return base;
    for (let n = 2; ; n++) if (!taken(`${base} ${n}`)) return `${base} ${n}`;
  }
  function untitledDated(day, taken) {
    const base = `${day}_untitled`;
    if (!taken(base)) return base;
    for (let n = 2; ; n++) if (!taken(`${base}-${n}`)) return `${base}-${n}`;
  }
  var TEMP_PLAIN = /^Untitled [a-z]+(?: [a-z]+)?(?: \d+)?$/;
  var TEMP_DATED = /^\d{4}-\d{2}-\d{2}_untitled(?:-\d+)?$/;
  var isTemporaryName = (basename) => TEMP_PLAIN.test(basename) || TEMP_DATED.test(basename);
  var nounOfTemporary = (basename) => TEMP_PLAIN.test(basename) ? basename.replace(/^Untitled /, "").replace(/ \d+$/, "") : null;
  var datedName = (day, title) => `${day}_${slugify(title) || "untitled"}`;
  function hashText(text) {
    let h = 2166136261;
    const s = String(text ?? "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return `${s.length.toString(36)}-${h.toString(36)}`;
  }
  var FRESH_MAX_AGE = 7 * 24 * 3600 * 1e3;
  function freshPrune(list2, now = Date.now()) {
    const out = [];
    for (const e of Array.isArray(list2) ? list2 : []) {
      const x = e;
      if (!x || typeof x.path !== "string" || typeof x.hash !== "string" || typeof x.ctime !== "number" || typeof x.at !== "number") continue;
      if (now - x.at > FRESH_MAX_AGE || out.some((y) => y.path === x.path)) continue;
      out.push(x);
    }
    return out;
  }
  function isUntouched(entry, now) {
    if (!entry || entry.path !== now.path || entry.ctime !== now.ctime) return false;
    const base = now.basename ?? (now.path.split("/").pop() ?? "").replace(/\.[^.]+$/, "");
    return isTemporaryName(base) && hashText(now.text) === entry.hash;
  }
  function takenName(names, name, self) {
    const want = name.trim().toLowerCase();
    if (!want) return null;
    for (const n of names) if (n !== self && n.toLowerCase() === want) return n;
    return null;
  }
  var MOST_USED_FALLBACK = ["journal", "note", "project"];
  function mostUsedTypes(events, allowed, now = Date.now(), n = 3, fallback = MOST_USED_FALLBACK) {
    const count = /* @__PURE__ */ new Map();
    for (const e of Array.isArray(events) ? events : []) {
      const x = e;
      if (!x || typeof x.type !== "string" || typeof x.t !== "number" || now - x.t > 30 * 864e5 || !allowed.includes(x.type)) continue;
      const have = count.get(x.type) ?? { c: 0, last: 0 };
      count.set(x.type, { c: have.c + 1, last: Math.max(have.last, x.t) });
    }
    const out = [...count.entries()].sort((a, b) => b[1].c - a[1].c || b[1].last - a[1].last).map(([t]) => t).slice(0, n);
    for (const t of [...fallback, ...allowed]) {
      if (out.length >= n) break;
      if (allowed.includes(t) && !out.includes(t)) out.push(t);
    }
    return out;
  }
  var madeEventsAfter = (events, type, now = Date.now()) => [...(Array.isArray(events) ? events : []).filter((e) => e && typeof e.type === "string" && now - e.t <= 30 * 864e5), { type, t: now }].slice(-200);
  var NOT_ASKED = /* @__PURE__ */ new Set(["type", "date", "created", "name", "title", "tags"]);
  function quickFieldsOf(spec) {
    const out = [];
    for (const f of [...spec?.required ?? [], ...spec?.quick ?? []]) if (!NOT_ASKED.has(f) && !out.includes(f)) out.push(f);
    return out;
  }
  function closedDefaults(spec) {
    const out = {};
    for (const f of spec?.required ?? []) {
      const v = spec?.values?.[f];
      if (v && v[0] && !NOT_ASKED.has(f)) out[f] = v[0];
    }
    return out;
  }
  var emptyValue = (v) => v === void 0 || v === null || typeof v === "string" && !v.trim() || Array.isArray(v) && !v.filter((x) => x !== null && String(x).trim()).length;
  function optionalNow(spec, field, fm) {
    const when = spec?.optional_when?.[field];
    if (!when) return false;
    return Object.entries(when).some(([k, vals]) => {
      const v = fm[k];
      return vals.includes(typeof v === "string" ? v.trim() : typeof v === "number" || typeof v === "boolean" ? String(v) : "");
    });
  }
  var CONNECT_FIELDS = ["projects", "key_elements", "topics"];
  var MUST_CONNECT = ["note", "document"];
  function nudgeOf(type, spec, fm, started, label = (_f, to) => to) {
    if (!started || !spec) return null;
    if (MUST_CONNECT.includes(type)) {
      const have = CONNECT_FIELDS.filter((f) => spec.links?.[f]);
      if (have.length && have.every((f) => emptyValue(fm[f]))) return { field: have[0] ?? "", text: "Connect it to a project, Key Element or topic" };
    }
    for (const f of spec.required ?? []) {
      if (NOT_ASKED.has(f) || !emptyValue(fm[f]) || optionalNow(spec, f, fm)) continue;
      const link2 = spec.links?.[f];
      if (link2) return { field: f, text: `Which ${label(f, link2.to).toLowerCase()} does it serve?` };
    }
    return null;
  }
  function freshHints(vim, first = "start writing") {
    return vim ? [["↵", first], ["⇥", "properties"]] : [["↵", first], ["⇥", "properties"], ["esc", "discard"]];
  }
  var keyOf = (owner) => `icor-fresh:${owner}`;
  var showsPath = (app, path) => {
    let hit = false;
    app.workspace.iterateAllLeaves((l) => {
      const st = l?.getViewState?.();
      const tab = st?.type === "markdown" || st?.type === "canvas";
      if (l?.view?.file?.path === path || tab && st?.state?.file === path) hit = true;
    });
    return hit;
  };
  var vimOn = (app) => !!app.vault.getConfig?.("vimMode");
  function freshNotes(host, opts) {
    const app = host.app;
    const reg = (ref) => host.registerEvent(ref);
    const key = keyOf(opts.owner);
    const load = () => {
      let raw = null;
      try {
        raw = app.loadLocalStorage?.(key);
      } catch {
        raw = null;
      }
      if (typeof raw === "string") {
        try {
          raw = JSON.parse(raw);
        } catch {
          raw = [];
        }
      }
      return freshPrune(raw);
    };
    const save = (list2) => {
      try {
        app.saveLocalStorage?.(key, list2.length ? list2 : null);
      } catch (e) {
        kitQuiet(e);
      }
    };
    const get = (path) => load().find((e) => e.path === path) ?? null;
    const forget = (path) => {
      const l = load();
      const n = l.filter((e) => e.path !== path);
      if (n.length !== l.length) save(n);
    };
    const seen = /* @__PURE__ */ new Set();
    const madeNow = /* @__PURE__ */ new Set();
    let started = false;
    const mark = (path, patch) => {
      if (patch.shown) seen.add(path);
      save(load().map((e) => e.path === path ? { ...e, ...patch } : e));
    };
    const fileAt2 = (path) => {
      const f = app.vault.getAbstractFileByPath(path);
      return f && f.extension ? f : null;
    };
    const untouched = async (path) => {
      const e = get(path), f = fileAt2(path);
      if (!e || !f) return false;
      const text = await app.vault.read(f);
      return isUntouched(e, { path: f.path, ctime: f.stat.ctime, text, basename: f.basename });
    };
    const trashing = /* @__PURE__ */ new Set();
    const discard = async (path) => {
      if (trashing.has(path)) return false;
      trashing.add(path);
      try {
        if (!await untouched(path)) {
          forget(path);
          return false;
        }
        const f = fileAt2(path);
        forget(path);
        if (!f) return false;
        await app.fileManager.trashFile(f);
        opts.onTrashed?.(path);
        return true;
      } finally {
        trashing.delete(path);
      }
    };
    const sweep = async () => {
      const gone = [];
      for (const e of load()) {
        if (!started && !madeNow.has(e.path)) continue;
        if (showsPath(app, e.path)) {
          if (!e.shown) mark(e.path, { shown: true });
          continue;
        }
        if (!fileAt2(e.path)) {
          forget(e.path);
          continue;
        }
        if (e.shown && await discard(e.path)) gone.push(e.path);
      }
      return gone;
    };
    reg(app.vault.on("modify", (f) => {
      const e = get(f.path);
      if (!e) return;
      void app.vault.read(f).then((text) => {
        if (hashText(text) !== e.hash) forget(f.path);
      });
    }));
    reg(app.vault.on("rename", (f, old) => {
      if (!get(old)) return;
      forget(old);
      void opts.onRenamed?.(f, old);
    }));
    reg(app.vault.on("delete", (f) => forget(f.path)));
    let timer = null;
    const later = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        void sweep();
      }, 250);
    };
    reg(app.workspace.on("layout-change", later));
    reg(app.workspace.on("file-open", later));
    host.register(() => {
      if (timer) window.clearTimeout(timer);
    });
    const syncOn = () => {
      try {
        return !!app.internalPlugins?.getPluginById?.("sync")?.enabled;
      } catch {
        return true;
      }
    };
    app.workspace.onLayoutReady(() => {
      window.setTimeout(() => {
        for (const e of load()) if (!e.shown && Date.now() - e.at > 2e3) mark(e.path, { shown: true });
        started = true;
        void sweep();
      }, syncOn() ? 6e4 : 1500);
    });
    const live = /* @__PURE__ */ new Set();
    host.register(() => {
      for (const d of [...live]) d();
    });
    const remember = (file, text) => {
      madeNow.add(file.path);
      const all = load();
      const prev = all.find((e) => e.path === file.path);
      const list2 = all.filter((e) => e.path !== file.path);
      const shown3 = !!prev?.shown || seen.has(file.path) || showsPath(app, file.path);
      list2.push({ path: file.path, ctime: file.stat.ctime, hash: hashText(text), at: prev?.at ?? Date.now(), ...shown3 ? { shown: shown3 } : {} });
      save(list2);
    };
    const open = async (file, o = {}) => {
      const ws = app.workspace;
      const before = ws.getMostRecentLeaf?.() ?? ws.activeLeaf ?? null;
      const prevActive = ws.activeLeaf ?? before;
      const emptyHere = !!before && before.view?.getViewType?.() === "empty";
      const where = o.where ?? "auto";
      const leaf = where === "here" || where === "auto" && emptyHere ? before ?? ws.getLeaf(false) : ws.getLeaf("tab");
      const wasEmpty = leaf === before && emptyHere;
      const prevState = leaf === before && !emptyHere ? leaf.getViewState() : null;
      const newTab = leaf !== before;
      await leaf.openFile(file, { active: true, state: { mode: "source" } });
      ws.setActiveLeaf(leaf, { focus: true });
      mark(file.path, { shown: true });
      const view = leaf.view;
      const root = view?.containerEl;
      if (!root) return leaf;
      const doc = docOf(root);
      const win = doc.defaultView ?? window;
      const vim = vimOn(app);
      root.classList.add("ik-fresh");
      const temp = file.basename;
      const startPath = file.path;
      const titleEl = () => {
        if (o.title && typeof o.title === "object") return root.querySelector(o.title.selector);
        if (o.title === "none") return null;
        const inline = root.querySelector(".inline-title");
        if (inline && inline.offsetParent !== null) return inline;
        return root.querySelector(".view-header-title");
      };
      const focusTitle = () => {
        const title = titleEl();
        if (!title) return;
        title.focus();
        const sel = doc.getSelection();
        if (sel && title.textContent) {
          const r = doc.createRange();
          r.selectNodeContents(title);
          sel.removeAllRanges();
          sel.addRange(r);
        }
      };
      focusTitle();
      for (const ms of [60, 180, 400]) {
        win.setTimeout(() => {
          const a = doc.activeElement;
          if (a && root.contains(a) && a.closest(".cm-content") && nothingTyped()) focusTitle();
        }, ms);
      }
      const sizer = root.querySelector(".cm-sizer") ?? root.querySelector(".view-content");
      let hints = null;
      if (sizer) {
        const box = newEl(doc, "div");
        box.className = "ik-fresh-hints";
        const text = sizer.querySelector(":scope > .cm-contentContainer");
        if (text) text.insertAdjacentElement("afterend", box);
        else sizer.appendChild(box);
        hints = keyHints(box, { hints: freshHints(vim, o.first) });
      }
      let exists = null;
      let existing = null;
      let scoped = null;
      const openExisting = () => {
        if (existing) void ws.getLeaf("tab").openFile(existing);
      };
      let scopeOf = null;
      const unscope = () => {
        if (scoped) {
          scopeOf?.unregister?.(scoped);
          scoped = null;
        }
      };
      const refs = [];
      let over = false;
      const done = () => {
        if (over) return;
        over = true;
        live.delete(done);
        root.classList.remove("ik-fresh");
        hints?.parentElement?.remove();
        hints = null;
        exists?.remove();
        existing = null;
        root.removeEventListener("keydown", onKey, true);
        root.removeEventListener("blur", onBlur, true);
        root.removeEventListener("input", onInput, true);
        for (const r of refs) {
          ws.offref?.(r);
          app.vault.offref?.(r);
        }
        refs.length = 0;
        unscope();
      };
      const nothingTyped = () => {
        const e = get(file.path);
        if (!e || leaf.view?.file?.path !== file.path) return false;
        const t = titleEl();
        if (t && t.textContent !== temp && (t.textContent ?? "").trim() !== "") return false;
        const ed = leaf.view?.editor;
        if (ed && typeof ed.getValue === "function" && hashText(ed.getValue()) !== e.hash) return false;
        return true;
      };
      const taken = (typed) => {
        const name = safeName(typed);
        if (!name || name.toLowerCase() === temp.toLowerCase()) return null;
        const folder = file.parent;
        const siblings = (folder?.children ?? []).filter((c) => c.extension === file.extension && c.path !== file.path);
        const hit = takenName(siblings.map((s) => s.basename), name);
        return hit ? siblings.find((s) => s.basename === hit) ?? null : null;
      };
      const refuse = (t, other, typed) => {
        t.textContent = temp;
        void app.vault.process(file, (md) => {
          const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(md);
          const head = m ? m[0] : "";
          const body = md.slice(head.length);
          return `${head}${typed.trim()}
${body}`;
        });
        exists?.remove();
        exists = newEl(doc, "div");
        exists.className = "ik-fresh-exists";
        const what = o.noun ?? "note";
        exists.textContent = `A ${what} called ${other.basename} exists · `;
        const k = newEl(doc, "span");
        k.className = "ik-key ik-key--quiet";
        k.textContent = "⌘↵";
        exists.appendChild(k);
        exists.appendChild(doc.createTextNode(" open it"));
        t.insertAdjacentElement("afterend", exists);
        existing = other;
        exists.setAttribute("role", "button");
        exists.tabIndex = 0;
        exists.addEventListener("click", openExisting);
        const sc = view?.scope ?? app.scope;
        if (!scoped && sc?.register) {
          scopeOf = sc;
          scoped = sc.register(["Mod"], "Enter", () => {
            if (!existing) return true;
            openExisting();
            return false;
          });
        }
      };
      const onKey = (ev) => {
        const t = titleEl();
        const tgt = ev.target instanceof Element ? ev.target : null;
        const fromTitle = !!t && !!tgt && (tgt === t || t.contains(tgt));
        const fromBody = !!tgt?.closest(".cm-content") && !tgt.closest(".metadata-container") && !!leaf.view?.editor;
        const noCards = !!leaf.view?.editor || !root.querySelector(".canvas-node");
        if (ev.key === "Escape" && o.esc !== false && !vim && (fromTitle || fromBody) && noCards && nothingTyped()) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          done();
          void (async () => {
            if (wasEmpty || !prevState) {
              if (newTab || wasEmpty) leaf.detach();
            } else await leaf.setViewState(prevState);
            await discard(file.path);
            if (prevActive && prevActive !== leaf && prevActive.parent) ws.setActiveLeaf(prevActive, { focus: true });
          })();
          return;
        }
        if (ev.key === "Enter" && !ev.isComposing && t && ev.target === t && o.guardName !== false) {
          const typed = t.textContent ?? "";
          const other = taken(typed);
          if (other) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            refuse(t, other, typed);
            const ed = leaf.view?.editor;
            if (ed) {
              ed.focus();
              ed.setCursor({ line: ed.lastLine(), ch: 0 });
            }
          }
        }
      };
      const onBlur = (ev) => {
        const t = titleEl();
        if (!t || ev.target !== t || o.guardName === false) return;
        const typed = t.textContent ?? "";
        const other = taken(typed);
        if (other) {
          ev.stopImmediatePropagation();
          refuse(t, other, typed);
        }
      };
      const onInput = () => {
        if (hints && !nothingTyped()) {
          hints.parentElement?.remove();
          hints = null;
        }
      };
      root.addEventListener("keydown", onKey, true);
      root.addEventListener("blur", onBlur, true);
      root.addEventListener("input", onInput, true);
      refs.push(ws.on("editor-change", (_ed, info2) => {
        if (info2?.file?.path === file.path && hints) {
          hints.parentElement?.remove();
          hints = null;
        }
      }));
      refs.push(ws.on("file-open", (f) => {
        if (ws.activeLeaf === leaf && f?.path !== file.path) done();
      }));
      refs.push(ws.on("layout-change", () => {
        if (!root.isConnected || leaf.view?.file?.path !== file.path) done();
      }));
      refs.push(app.vault.on("rename", (_f, old) => {
        if (old === startPath) {
          exists?.remove();
          done();
        }
      }));
      live.add(done);
      return leaf;
    };
    return { remember, forget, isFresh: (p) => !!get(p), entries: load, open, sweep, discard };
  }

  // kit/update-guard.ts
  var GUARD_KEY = "icorUpdateGuard";
  var GUARD_OWN_KEY = "icorUpdateGuardData";
  var isPlain = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  var BACKUP_ROOT = ".icor-for-life/backups";
  function compareVersions(a, b) {
    const split = (v) => {
      const s = String(v ?? "").trim().replace(/^v/i, "").replace(/\+.*$/, "");
      const dash = s.indexOf("-");
      const main = dash < 0 ? s : s.slice(0, dash), pre = dash < 0 ? "" : s.slice(dash + 1);
      return { nums: main.split(".").map((n) => parseInt(n, 10) || 0), pre: pre ? pre.split(".") : [] };
    };
    const x = split(a), y = split(b);
    for (let i = 0; i < Math.max(x.nums.length, y.nums.length, 3); i++) {
      const d = (x.nums[i] ?? 0) - (y.nums[i] ?? 0);
      if (d) return d < 0 ? -1 : 1;
    }
    if (!x.pre.length && !y.pre.length) return 0;
    if (!x.pre.length) return 1;
    if (!y.pre.length) return -1;
    for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
      const p = x.pre[i], q = y.pre[i];
      if (p === void 0) return -1;
      if (q === void 0) return 1;
      const pn = /^\d+$/.test(p), qn = /^\d+$/.test(q);
      if (pn && qn) {
        const d = Number(p) - Number(q);
        if (d) return d < 0 ? -1 : 1;
        continue;
      }
      if (pn !== qn) return pn ? -1 : 1;
      if (p !== q) return p < q ? -1 : 1;
    }
    return 0;
  }
  var versionKey = (v) => {
    const s = String(v ?? "").trim().replace(/^v/i, "").replace(/\+.*$/, "");
    const dash = s.indexOf("-");
    const nums = (dash < 0 ? s : s.slice(0, dash)).split(".").map((n) => parseInt(n, 10) || 0);
    while (nums.length < 3) nums.push(0);
    return `${nums.join(".")}${dash < 0 ? "" : s.slice(dash)}`;
  };
  var doneHas = (done, v) => Object.keys(done).some((k) => versionKey(k) === versionKey(v));
  function pendingChanges(changes, last, current, done = {}) {
    return changes.filter((c) => c && typeof c.version === "string" && compareVersions(c.version, last) > 0 && compareVersions(c.version, current) <= 0 && !doneHas(done, c.version)).sort((a, b) => compareVersions(a.version, b.version));
  }
  function ownData(data) {
    if (!isPlain(data) || !Object.prototype.hasOwnProperty.call(data, GUARD_KEY)) return data;
    const { [GUARD_KEY]: _g, ...own } = data;
    void _g;
    const keys = Object.keys(own);
    if (keys.length === 1 && keys[0] === GUARD_OWN_KEY) return own[GUARD_OWN_KEY];
    return keys.length ? own : null;
  }
  function withRecord(own, state) {
    if (isPlain(own) && !(state && Object.prototype.hasOwnProperty.call(own, GUARD_OWN_KEY))) {
      const { [GUARD_KEY]: _g, ...rest } = own;
      void _g;
      return state ? { ...rest, [GUARD_KEY]: state } : rest;
    }
    if (!state) return own;
    if (own === null || own === void 0) return { [GUARD_KEY]: state };
    return { [GUARD_KEY]: state, [GUARD_OWN_KEY]: own };
  }
  function readState(data) {
    const s = data && typeof data === "object" ? data[GUARD_KEY] : null;
    if (!s || typeof s !== "object") return null;
    const o = s;
    const last = o.lastRunVersion;
    if (typeof last !== "string" || !last) return null;
    const done = {};
    if (o.done && typeof o.done === "object") {
      for (const [k, v] of Object.entries(o.done)) if (typeof v === "string") done[k] = v;
    }
    const r = o.running;
    const running = r && typeof r === "object" && typeof r.version === "string" ? { version: r.version, since: typeof r.since === "string" ? r.since : "" } : null;
    const backups = {};
    if (o.backups && typeof o.backups === "object") {
      for (const [k, v] of Object.entries(o.backups)) {
        const b = v;
        const first = b?.first;
        if (b && Array.isArray(b.paths) && b.paths.every((p) => typeof p === "string")) backups[k] = { paths: b.paths.map(String), print: typeof b.print === "string" ? b.print : "", ...typeof first === "string" ? { first } : {} };
      }
    }
    let applied = null;
    const a = o.applied;
    if (a && typeof a === "object" && typeof a.from === "string" && typeof a.to === "string" && Array.isArray(a.changes)) {
      const changes = [];
      for (const c of a.changes) {
        if (!c || typeof c.version !== "string") continue;
        const after = {};
        if (c.after && typeof c.after === "object") for (const [k, v] of Object.entries(c.after)) after[k] = typeof v === "number" ? v : null;
        changes.push({ version: c.version, title: typeof c.title === "string" ? c.title : "", backup: typeof c.backup === "string" ? c.backup : null, after, at: typeof c.at === "string" ? c.at : "" });
      }
      if (changes.length) applied = { from: a.from, to: a.to, changes };
    }
    const u = o.undoing;
    const undoing = u && typeof u === "object" ? { saved: typeof u.saved === "string" ? u.saved : null, since: typeof u.since === "string" ? u.since : "" } : null;
    return { lastRunVersion: last, done, running, backups, applied, undoing };
  }
  function guardDecision(data, current, changes, unreadable = false) {
    const stored = unreadable ? null : readState(data);
    const hadData = unreadable || !!data && typeof data === "object" && Object.keys(data).some((k) => k !== GUARD_KEY);
    if (!stored && !hadData) return { kind: "fresh", last: current, pending: [], state: { lastRunVersion: current, done: {}, running: null, backups: {}, applied: null, undoing: null } };
    const last = stored?.lastRunVersion ?? "0.0.0";
    const done = stored?.done ?? {};
    const keep = { running: stored?.running ?? null, backups: stored?.backups ?? {}, applied: stored?.applied ?? null, undoing: stored?.undoing ?? null };
    const pending = pendingChanges(changes, last, current, done);
    if (pending.length) return { kind: "breaking", last, pending, state: { lastRunVersion: last, done, ...keep } };
    const cmp = compareVersions(current, last);
    return { kind: cmp === 0 && stored ? "same" : cmp < 0 ? "downgrade" : "normal", last, pending: [], state: {
      lastRunVersion: current,
      done,
      running: null,
      backups: {},
      undoing: stored?.undoing ?? null,
      // undo is offered for the update that made the changes, not after a later one
      applied: stored?.applied && compareVersions(stored.applied.to, current) === 0 ? stored.applied : null
    } };
  }
  function ownBackupPath(pluginId, path) {
    const p = safeVaultPath(path, true);
    const dir = `${BACKUP_ROOT}/${String(pluginId).replace(/[^a-z0-9._-]/gi, "-")}/`;
    return p && p.startsWith(dir) && /\.zip$/i.test(p) && !p.slice(dir.length).includes("/") ? p : null;
  }
  var two = (n) => String(n).padStart(2, "0");
  var localDay = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  function backupPathFor(pluginId, version, day, n = 1) {
    const id = String(pluginId).replace(/[^a-z0-9._-]/gi, "-");
    const v = String(version).replace(/[^a-z0-9._-]/gi, "-");
    return `${BACKUP_ROOT}/${id}/${v}-${localDay(day)}${n > 1 ? `-${n}` : ""}.zip`;
  }
  function safeVaultPath(path, inBackups = false) {
    if (typeof path !== "string") return null;
    const p = path.replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/^\.\//, "").replace(/\/$/, "");
    if (!p || p.startsWith("/") || /^[a-z]:/i.test(p) || p.split("/").some((s) => s === ".." || s === "." || s === "")) return null;
    const low = p.toLowerCase();
    if (!inBackups && (low === BACKUP_ROOT || low.startsWith(`${BACKUP_ROOT}/`))) return null;
    return p;
  }
  var CRC = null;
  function crc32(bytes) {
    if (!CRC) {
      CRC = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c2 = i;
        for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
        CRC[i] = c2 >>> 0;
      }
    }
    let c = 4294967295;
    for (const b of bytes) c = (CRC[(c ^ b) & 255] ?? 0) ^ c >>> 8;
    return (c ^ 4294967295) >>> 0;
  }
  var utf8 = (s) => new TextEncoder().encode(s);
  function zipStore(files) {
    if (files.length > 65535) throw new Error(`a backup of ${files.length} files is more than one zip holds`);
    const parts = [], central = [];
    let offset = 0;
    for (const f of files) {
      const name = utf8(f.name), data = f.data, crc = crc32(data), d = f.date ?? /* @__PURE__ */ new Date();
      const time = (d.getHours() & 31) << 11 | (d.getMinutes() & 63) << 5 | Math.floor(d.getSeconds() / 2) & 31;
      const date = (Math.max(1980, d.getFullYear()) - 1980 & 127) << 9 | (d.getMonth() + 1 & 15) << 5 | d.getDate() & 31;
      const local = new Uint8Array(30 + name.length), lv = new DataView(local.buffer);
      lv.setUint32(0, 67324752, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 2048, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, time, true);
      lv.setUint16(12, date, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, name.length, true);
      lv.setUint16(28, 0, true);
      local.set(name, 30);
      const cen = new Uint8Array(46 + name.length), cv = new DataView(cen.buffer);
      cv.setUint32(0, 33639248, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 2048, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, time, true);
      cv.setUint16(14, date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true);
      cv.setUint32(42, offset, true);
      cen.set(name, 46);
      parts.push(local, data);
      central.push(cen);
      offset += local.length + data.length;
      if (offset > 4294967295) throw new Error("a backup of more than 4 GiB is more than one zip holds");
    }
    const size = central.reduce((n, c) => n + c.length, 0);
    if (offset + size > 4294967295) throw new Error("a backup of more than 4 GiB is more than one zip holds");
    const end = new Uint8Array(22), ev = new DataView(end.buffer);
    ev.setUint32(0, 101010256, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, size, true);
    ev.setUint32(16, offset, true);
    const out = new Uint8Array(offset + size + 22);
    let at = 0;
    for (const p of [...parts, ...central, end]) {
      out.set(p, at);
      at += p.length;
    }
    return out;
  }
  function unzipStore(zip) {
    const v = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
    let end = -1;
    for (let i = zip.length - 22; i >= Math.max(0, zip.length - 22 - 65535); i--) if (v.getUint32(i, true) === 101010256) {
      end = i;
      break;
    }
    if (end < 0) throw new Error("not a zip");
    const count = v.getUint16(end + 10, true);
    let at = v.getUint32(end + 16, true);
    const out = [];
    const dec = new TextDecoder();
    for (let k = 0; k < count; k++) {
      if (v.getUint32(at, true) !== 33639248) throw new Error("a damaged zip");
      const method = v.getUint16(at + 10, true), crc = v.getUint32(at + 16, true), size = v.getUint32(at + 20, true), raw = v.getUint32(at + 24, true);
      const nl = v.getUint16(at + 28, true), xl = v.getUint16(at + 30, true), cl = v.getUint16(at + 32, true), off = v.getUint32(at + 42, true);
      const name = dec.decode(zip.subarray(at + 46, at + 46 + nl));
      if (method !== 0 || size !== raw) throw new Error(`${name} in the backup is compressed; only the guard's own backups can be put back`);
      if (v.getUint32(off, true) !== 67324752) throw new Error("a damaged zip");
      const start = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true);
      const data = zip.slice(start, start + size);
      if (data.length !== size || crc32(data) !== crc) throw new Error(`${name} in the backup is damaged`);
      out.push({ name, data });
      at += 46 + nl + xl + cl;
    }
    return out;
  }
  var releaseNotesUrl = (pluginId, version) => `https://github.com/myICOR/${pluginId}/releases/tag/${version}`;
  function guardHeading(name, change) {
    const t = String(change.title ?? "").trim().replace(/^changes\s+/i, "");
    return `${name} ${change.version} changes ${t || "how it works"}`;
  }
  var GUARDS = /* @__PURE__ */ new Map();
  var bus = () => {
    const w = kitHome();
    const b = w.icorUpdateGuard ??= {};
    b.chain ??= Promise.resolve();
    b.running ??= {};
    return b;
  };
  var sleep = (ms) => new Promise((r) => {
    const w = mainWin();
    if (w) w.setTimeout(r, ms);
    else r();
  });
  var errText = (e) => e instanceof Error ? e.message : String(e);
  var mainDoc = () => {
    const w = mainWin();
    return w?.activeDocument ?? w?.document;
  };
  var UpdateGuardImpl = class {
    constructor(plugin, o) {
      this.plugin = plugin;
      this.o = o;
      const seen = /* @__PURE__ */ new Set();
      for (const c of o.changes ?? []) {
        const k = versionKey(c.version);
        if (seen.has(k)) throw new Error(`ICOR kit update guard: two breaking changes for ${c.version}; one change per version`);
        seen.add(k);
      }
    }
    plugin;
    o;
    kind = null;
    pending = [];
    state = null;
    interrupted = null;
    deferred = false;
    checked = false;
    openNow = false;
    busy = false;
    badgeRef = null;
    /** what the plugin last saved (or loaded), whatever it is (kit 1.12.2: a plain object, nothing, or an array or text):
     *  every write, the plugin's and the guard's, is the whole of it with the guard's record beside it (withRecord),
     *  started in the order they were asked for; so the guard never writes back older settings */
    own = null;
    /** the plugin saved since this start: data.json that could not be read may be written over from then on */
    saved = false;
    saves = 0;
    /** while check() reads what ran last: settles once the record is known (or reading failed) */
    deciding = null;
    raw = null;
    /** the plugin's own loadData, unwrapped: the guard reads its record through it */
    rawLoad = null;
    get name() {
      return this.o.name || this.plugin.manifest.name;
    }
    get version() {
      return String(this.plugin.manifest.version ?? "0.0.0");
    }
    get waiting() {
      return this.pending.length > 0;
    }
    get blocking() {
      return this.pending.some((c) => !c.compatible);
    }
    now() {
      return this.o.now ? this.o.now() : /* @__PURE__ */ new Date();
    }
    /** data.json is written by one writer: one write at a time, and what is asked for while one runs is folded into one
     *  more write, made with what is newest when it starts (the plugin's last settings and the guard's record). So no two
     *  writes overlap, and the last write to finish is always the newest. An idle write starts at once, as before. */
    writing = false;
    again = null;
    /** data.json could not be read: nothing is written over it until the plugin saves settings of its own */
    unreadable = false;
    payload() {
      return withRecord(this.own, this.state);
    }
    write() {
      if (this.writing) {
        if (!this.again) {
          let resolve, reject;
          const promise = new Promise((a, b) => {
            resolve = a;
            reject = b;
          });
          this.again = { promise, resolve, reject };
        }
        return this.again.promise;
      }
      this.writing = true;
      let run;
      try {
        run = Promise.resolve(this.raw(this.payload()));
      } catch (e) {
        run = Promise.reject(e instanceof Error ? e : new Error(String(e)));
      }
      const settle = () => {
        this.writing = false;
        const next = this.again;
        this.again = null;
        if (next) this.write().then(next.resolve, next.reject);
      };
      run.then(settle, settle);
      return run;
    }
    /** The guard's record, written beside what the plugin last saved. */
    persist() {
      if (this.unreadable && !this.saved) return Promise.resolve();
      return this.write();
    }
    /** The plugin's loadData without the guard's record (ownData): the plugin's first-run check never takes the record
     *  for settings of its own. */
    wrapLoad() {
      const p = this.plugin;
      if (this.rawLoad || typeof p.loadData !== "function") return;
      const load = p.loadData.bind(p);
      this.rawLoad = load;
      p.loadData = async () => {
        const saves = this.saves;
        const own = ownData(await load());
        if (this.state && this.saves === saves && !this.writing && !this.again) this.own = own;
        return own;
      };
    }
    wrapSave() {
      const p = this.plugin;
      if (this.raw) return;
      if (typeof p.saveData !== "function") {
        this.raw = async () => {
        };
        return;
      }
      this.raw = p.saveData.bind(p);
      p.saveData = (data) => {
        this.own = ownData(data);
        this.saved = true;
        this.saves++;
        if (!this.state && this.deciding) return this.deciding.then(() => this.write());
        return this.write();
      };
    }
    async check() {
      if (this.checked) return this.kind ?? "same";
      this.checked = true;
      this.wrapSave();
      this.wrapLoad();
      let decided;
      this.deciding = new Promise((r) => {
        decided = r;
      });
      try {
        return await this.decide();
      } finally {
        this.deciding = null;
        decided();
      }
    }
    async decide() {
      let data = null, unreadable = false;
      try {
        data = this.rawLoad ? await this.rawLoad() : null;
      } catch (e) {
        unreadable = true;
        console.warn(`${this.name}: its data could not be read; the update guard assumes it comes from before every change`, e);
      }
      if (!unreadable && !this.saved) this.own = ownData(data);
      this.unreadable = unreadable;
      let d = guardDecision(data, this.version, this.o.changes ?? [], unreadable);
      if (d.kind === "fresh") {
        const since0 = pendingChanges(this.o.changes ?? [], "0.0.0", this.version);
        let older = false;
        for (const c of since0) {
          if (!c.present) continue;
          try {
            if (await c.present(this.plugin.app)) {
              older = true;
              break;
            }
          } catch (e) {
            console.warn(`${this.name}: could not tell whether notes from an older version are there`, e);
          }
        }
        if (older) d = { kind: "breaking", last: "0.0.0", pending: since0, state: { lastRunVersion: "0.0.0", done: {}, running: null, backups: {}, applied: null, undoing: null } };
      }
      this.kind = d.kind;
      this.pending = d.pending;
      this.state = d.state;
      this.interrupted = d.state.running?.version ?? null;
      if (d.state.undoing) console.warn(`${this.name}: an undo stopped partway; the notes as they were before it are in ${d.state.undoing.saved ?? "no backup (none was needed)"}`);
      if (d.kind !== "breaking" && d.kind !== "same" && !unreadable) {
        try {
          await this.persist();
        } catch (e) {
          console.warn(`${this.name}: could not record the version that ran`, e);
        }
      }
      GUARDS.set(this.plugin.manifest.id, this);
      if (typeof this.plugin.register === "function") this.plugin.register(() => {
        if (GUARDS.get(this.plugin.manifest.id) === this) GUARDS.delete(this.plugin.manifest.id);
        this.dropBadges();
        const ws = this.plugin.app.workspace;
        if (this.badgeRef && ws?.offref) ws.offref(this.badgeRef);
      });
      if (typeof this.plugin.addCommand === "function") this.plugin.addCommand({
        id: "review-pending-update",
        name: "Review pending update",
        checkCallback: (checking) => {
          if (!this.waiting && !this.undoable) return false;
          if (!checking) void (this.waiting ? this.open({ user: true }) : this.openUndo());
          return true;
        }
      });
      if (d.kind === "breaking") {
        const ws = this.plugin.app.workspace;
        const go = () => {
          this.drawBadges();
          void this.open();
        };
        if (ws?.onLayoutReady) ws.onLayoutReady(go);
        else go();
        if (ws?.on) this.badgeRef = ws.on("layout-change", () => this.drawBadges());
      }
      return d.kind;
    }
    notNow() {
      this.deferred = true;
      this.drawBadges();
    }
    /** The affected files now (folders opened up to their files): their safe paths and a fingerprint (path, size, time) to
     *  tell whether they changed. A path that would leave the vault fails the whole backup. `existing`: only those there. */
    async affected(c, existing = false) {
      const raw = c.touches ? await c.touches(this.plugin.app) : [];
      const ad = this.plugin.app.vault.adapter;
      const out = /* @__PURE__ */ new Set();
      const add = async (p, depth) => {
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        if (s?.type === "folder") {
          if (!ad.list) throw new Error(`${p} is a folder, and this vault cannot list it`);
          if (depth > 32) throw new Error(`${p} is nested too deep`);
          const l = await ad.list(p);
          for (const f of l.files) {
            const q = safeVaultPath(f);
            if (q) out.add(q);
          }
          for (const f of l.folders) {
            const q = safeVaultPath(f);
            if (q) await add(q, depth + 1);
          }
          return;
        }
        if (existing && !s && !await ad.exists(p)) return;
        out.add(p);
      };
      for (const r of raw ?? []) {
        const p = safeVaultPath(r);
        if (!p) throw new Error(`the update names a path outside the vault (${String(r)}), so nothing is backed up or changed`);
        await add(p, 0);
      }
      const paths = [...out].sort();
      const marks = [];
      for (const p of paths) {
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        marks.push(`${p}\0${s ? `${s.size}:${s.mtime}` : await ad.exists(p) ? "?" : "-"}`);
      }
      return { paths, print: marks.join("\n") };
    }
    /** Makes a version's backup (never over an existing file: the next free name), and checks it was written whole. */
    async backup(c, paths, print) {
      const ad = this.plugin.app.vault.adapter;
      const files = [];
      const missing = [];
      for (const p of paths) {
        if (!await ad.exists(p)) {
          missing.push(p);
          continue;
        }
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        files.push({ name: p, data: new Uint8Array(await ad.readBinary(p)), ...s?.mtime ? { date: new Date(s.mtime) } : {} });
      }
      const now = this.now();
      const about = { plugin: this.plugin.manifest.id, name: this.name, from: this.state?.lastRunVersion ?? null, to: this.version, change: c.version, title: c.title, made: now.toISOString(), files: files.map((f) => f.name), missing };
      let aboutName = "icor-backup.json";
      for (let n2 = 2; files.some((f) => f.name === aboutName); n2++) aboutName = `icor-backup-${n2}.json`;
      files.push({ name: aboutName, data: utf8(`${JSON.stringify(about, null, 2)}
`), date: now });
      const zip = zipStore(files);
      const dir = `${BACKUP_ROOT}/${this.plugin.manifest.id.replace(/[^a-z0-9._-]/gi, "-")}`;
      let at = "";
      for (const part of dir.split("/")) {
        at = at ? `${at}/${part}` : part;
        if (!await ad.exists(at)) await ad.mkdir(at);
      }
      let n = 1, path = backupPathFor(this.plugin.manifest.id, c.version, now, n);
      while (await ad.exists(path)) path = backupPathFor(this.plugin.manifest.id, c.version, now, ++n);
      const buf = zip.byteOffset === 0 && zip.byteLength === zip.buffer.byteLength ? zip.buffer : zip.slice().buffer;
      await ad.writeBinary(path, buf);
      const back = new Uint8Array(await ad.readBinary(path));
      if (back.length !== zip.length || crc32(back) !== crc32(zip)) throw new Error(`the backup ${path} could not be read back as written`);
      const st = this.state;
      st.backups ??= {};
      const was = st.backups[c.version];
      st.backups[c.version] = { paths: [...was?.paths ?? [], path], print, ...was?.first ? { first: was.first } : {} };
      return path;
    }
    /** The backup for each waiting change: the one already made is kept while it is there and its files are as they were;
     *  otherwise a new one (never over the old). One at a time. */
    backingUp = null;
    ensureBackups() {
      const run = (this.backingUp ?? Promise.resolve()).then(async () => {
        const ad = this.plugin.app.vault.adapter;
        let changed = false;
        for (const c of this.pending) {
          const { paths, print } = await this.affected(c);
          if (!paths.length) continue;
          const had = this.state?.backups?.[c.version];
          const last = had?.paths[had.paths.length - 1];
          if (had && last && had.print === print && await ad.exists(last)) continue;
          await this.backup(c, paths, print);
          changed = true;
        }
        if (changed) await this.persist();
      });
      this.backingUp = run.catch(() => void 0);
      return run;
    }
    /** Backs up, then runs the migrations: only the notice's Continue calls this. */
    async #proceed(progress) {
      const id = this.plugin.manifest.id, b = bus();
      if (this.busy || b.running[id]) return { ok: false, error: `${this.name} is already updating (in this window or another copy of it)` };
      this.busy = true;
      b.running[id] = true;
      try {
        progress("Making the backup…");
        await this.ensureBackups();
        if (this.unreadable && !this.saved) {
          const ad = this.plugin.app.vault.adapter, cfg = this.plugin.app.vault.configDir;
          const src = cfg ? `${cfg}/plugins/${id}/data.json` : null;
          if (src && await ad.exists(src)) {
            const bytes = new Uint8Array(await ad.readBinary(src));
            await this.writeZip(`data-unreadable`, zipStore([{ name: "data.json", data: bytes }]));
          }
          this.unreadable = false;
        }
        const from = this.state.lastRunVersion;
        const was = this.state.applied;
        const applied = was && was.from === from && compareVersions(was.to, this.version) === 0 ? [...was.changes] : [];
        for (const c of [...this.pending]) {
          if (this.state && doneHas(this.state.done, c.version)) {
            this.pending = this.pending.filter((x) => x !== c);
            continue;
          }
          if (c.migrate) {
            progress(`Updating for ${c.version}…`);
            const before = this.state.backups?.[c.version];
            if (before && !before.first) before.first = before.paths[before.paths.length - 1];
            this.state.running = { version: c.version, since: this.now().toISOString() };
            await this.persist();
            await c.migrate(this.plugin.app);
            const at = applied.findIndex((x) => versionKey(x.version) === versionKey(c.version));
            const entry = { version: c.version, title: c.title, backup: before?.first ?? null, after: await this.fingerprints(c), at: this.now().toISOString() };
            if (at >= 0) applied[at] = entry;
            else applied.push(entry);
            this.state.applied = { from, to: this.version, changes: [...applied] };
          }
          this.state.done[c.version] = this.now().toISOString();
          this.state.running = null;
          if (this.state.backups) delete this.state.backups[c.version];
          this.pending = this.pending.filter((x) => x !== c);
          await this.persist();
        }
        this.state.lastRunVersion = this.version;
        this.state.running = null;
        await this.persist();
        this.kind = "normal";
        this.interrupted = null;
        this.deferred = false;
        this.dropBadges();
        try {
          this.o.onMigrated?.();
        } catch (e) {
          console.error(e);
        }
        return { ok: true };
      } catch (e) {
        try {
          if (this.state) {
            this.state.running = null;
            await this.persist();
          }
        } catch (e2) {
          kitQuiet(e2);
        }
        return { ok: false, error: errText(e) };
      } finally {
        this.busy = false;
        delete b.running[id];
      }
    }
    /** Each file a change touches as it is now: its CRC-32, or null when there is none. */
    async fingerprints(c) {
      const ad = this.plugin.app.vault.adapter;
      const out = {};
      let paths = [];
      try {
        paths = (await this.affected(c)).paths;
      } catch {
        paths = [];
      }
      for (const p of paths) out[p] = await ad.exists(p) ? crc32(new Uint8Array(await ad.readBinary(p))) : null;
      return out;
    }
    // --- undo: "Undo this update's changes to my notes" ---------------------------------------------------------------
    get undoable() {
      const a = this.state?.applied;
      return a && a.changes.some((c) => c.backup) ? a : null;
    }
    /** What an undo would do: the files to put back (from each backup, newest change first, so the oldest state wins),
     *  those edited since the migration, and those the migration made that the backup cannot have. */
    async undoPlan() {
      const a = this.undoable;
      if (!a) throw new Error("there is nothing to undo");
      const ad = this.plugin.app.vault.adapter;
      const files = /* @__PURE__ */ new Map();
      const edited = /* @__PURE__ */ new Set(), made = /* @__PURE__ */ new Set();
      const checked = /* @__PURE__ */ new Set();
      for (const c of [...a.changes].reverse()) {
        if (!c.backup) continue;
        const zipPath = ownBackupPath(this.plugin.manifest.id, c.backup);
        if (!zipPath) throw new Error(`the backup recorded for ${c.version} is not one of ${this.name}'s own`);
        if (!await ad.exists(zipPath)) throw new Error(`the backup ${zipPath} is no longer there`);
        const entries = unzipStore(new Uint8Array(await ad.readBinary(zipPath)));
        const aboutEntry = entries[entries.length - 1];
        let about = {};
        try {
          about = JSON.parse(new TextDecoder().decode(aboutEntry?.data));
        } catch {
          throw new Error(`the backup ${c.backup} has no list of its notes`);
        }
        const names = new Set(Array.isArray(about.files) ? about.files.filter((x) => typeof x === "string") : []);
        for (const m of Array.isArray(about.missing) ? about.missing : []) if (typeof m === "string" && safeVaultPath(m)) made.add(m);
        for (const e of entries.slice(0, -1)) {
          if (!names.has(e.name)) continue;
          const p = safeVaultPath(e.name);
          if (!p) throw new Error(`the backup names a path outside the vault (${e.name})`);
          files.set(p, e.data);
        }
        for (const p of names) {
          const q = safeVaultPath(p);
          if (!q || checked.has(q)) continue;
          checked.add(q);
          const now = await ad.exists(q) ? crc32(new Uint8Array(await ad.readBinary(q))) : null;
          const after = Object.prototype.hasOwnProperty.call(c.after, q) ? c.after[q] : void 0;
          if (after === void 0 ? now !== null : now !== after) edited.add(q);
        }
      }
      for (const p of files.keys()) made.delete(p);
      for (const p of [...made]) if (!await ad.exists(p)) made.delete(p);
      return { files, edited: [...edited].filter((p) => files.has(p)).sort(), made: [...made].sort() };
    }
    /** Writes one note: through Obsidian's Vault API when it indexes the path (open notes and the cache follow), else
     *  through the adapter (folders made as needed). */
    async putFile(p, data) {
      const app = this.plugin.app, v = app.vault, ad = v.adapter;
      const buf = data.slice().buffer;
      const f = v.getAbstractFileByPath?.(p);
      if (f && typeof f.extension === "string" && v.modifyBinary) await v.modifyBinary(f, buf);
      else {
        const parts = p.split("/");
        let at = "";
        for (const part of parts.slice(0, -1)) {
          at = at ? `${at}/${part}` : part;
          if (!await ad.exists(at)) await ad.mkdir(at);
        }
        if (!f && !await ad.exists(p) && v.createBinary && !p.split("/").some((x) => x.startsWith("."))) await v.createBinary(p, buf);
        else await ad.writeBinary(p, buf);
      }
      if (crc32(new Uint8Array(await ad.readBinary(p))) !== crc32(data)) throw new Error(`${p} could not be put back as it was`);
    }
    /** Puts the notes back as they were before the update (`skip`: leave these as they are), after a backup of them as
     *  they are now; then the migrations count as not applied and the plugin works the old way until Continue again.
     *  `seen`: the edited notes the person was shown; a note edited since (Sync, another window) stops it, to be shown.
     *  A write that fails takes back the notes already put back; a stop (a crash) is on record (`undoing`). */
    async #undo(skip, seen, progress) {
      const id = this.plugin.manifest.id, b = bus();
      if (this.busy || b.running[id]) return { ok: false, error: `${this.name} is already updating` };
      this.busy = true;
      b.running[id] = true;
      const written = [];
      let saved = null;
      try {
        const a = this.undoable;
        const plan = await this.undoPlan();
        const unseen = plan.edited.filter((p) => !seen.has(p) && !skip.has(p));
        if (unseen.length) return { ok: false, edited: plan.edited, error: `${unseen.length === 1 ? "a note was" : "notes were"} edited while this was open` };
        const ad = this.plugin.app.vault.adapter;
        const put = [...plan.files.entries()].filter(([p]) => !skip.has(p));
        if (!put.length) return { ok: false, error: "every note it would put back is skipped, so the update stays as it is" };
        progress("Making a backup of the notes as they are now…");
        const now = /* @__PURE__ */ new Map();
        for (const [p] of put) now.set(p, await ad.exists(p) ? new Uint8Array(await ad.readBinary(p)) : null);
        const nowFiles = [...now.entries()].filter((e) => !!e[1]).map(([name, data]) => ({ name, data }));
        if (nowFiles.length) {
          nowFiles.push({ name: "icor-backup.json", data: utf8(`${JSON.stringify({ plugin: id, name: this.name, undo: a.to, made: this.now().toISOString(), files: nowFiles.map((f) => f.name) }, null, 2)}
`) });
          saved = await this.writeZip(`undo-${a.to}`, zipStore(nowFiles));
        }
        this.state.undoing = { saved, since: this.now().toISOString() };
        await this.persist();
        progress("Putting the notes back…");
        for (const [p, data] of put) {
          written.push({ p, before: now.get(p) ?? null });
          await this.putFile(p, data);
        }
        const st = this.state;
        for (const c of a.changes) for (const k of Object.keys(st.done)) if (versionKey(k) === versionKey(c.version)) delete st.done[k];
        st.lastRunVersion = a.from;
        st.applied = null;
        st.undoing = null;
        await this.persist();
        this.pending = pendingChanges(this.o.changes ?? [], a.from, this.version, st.done);
        this.kind = this.pending.length ? "breaking" : this.kind;
        this.deferred = true;
        this.drawBadges();
        try {
          this.o.onUndone?.();
        } catch (e) {
          console.error(e);
        }
        return { ok: true, restored: put.length, saved };
      } catch (e) {
        const left = [];
        for (const w of written.reverse()) {
          try {
            if (w.before) await this.putFile(w.p, w.before);
            else if (this.plugin.app.vault.adapter.remove) await this.plugin.app.vault.adapter.remove(w.p);
            else left.push(w.p);
          } catch {
            left.push(w.p);
          }
        }
        try {
          if (this.state) {
            this.state.undoing = left.length ? this.state.undoing : null;
            await this.persist();
          }
        } catch (e2) {
          kitQuiet(e2);
        }
        return { ok: false, error: errText(e), saved, ...left.length ? { partly: left } : {} };
      } finally {
        this.busy = false;
        delete b.running[id];
      }
    }
    /** Writes a zip in the plugin's backups folder under `<stem>-<date>[-n].zip` (never over a file) and checks it. */
    async writeZip(stem, zip) {
      const ad = this.plugin.app.vault.adapter;
      const dir = `${BACKUP_ROOT}/${this.plugin.manifest.id.replace(/[^a-z0-9._-]/gi, "-")}`;
      let at = "";
      for (const part of dir.split("/")) {
        at = at ? `${at}/${part}` : part;
        if (!await ad.exists(at)) await ad.mkdir(at);
      }
      let n = 1, path = backupPathFor(this.plugin.manifest.id, stem, this.now(), n);
      while (await ad.exists(path)) path = backupPathFor(this.plugin.manifest.id, stem, this.now(), ++n);
      await ad.writeBinary(path, zip.slice().buffer);
      const back = new Uint8Array(await ad.readBinary(path));
      if (back.length !== zip.length || crc32(back) !== crc32(zip)) throw new Error(`the backup ${path} could not be read back as written`);
      return path;
    }
    /** "Undo this update's changes to my notes": one confirmation, in plain words. */
    async openUndo() {
      const a = this.undoable;
      if (!a || this.openNow) return;
      const Modal = kitObsidian()?.Modal;
      if (!Modal) return;
      this.openNow = true;
      this.plugin.app.setting?.close?.();
      await new Promise((done) => {
        const m = new Modal(this.plugin.app);
        const el = m.contentEl, doc = docOf(el);
        const mk4 = (parent, tag, cls, text) => {
          const e = newEl(doc, tag);
          if (cls) e.className = cls;
          if (text !== void 0) e.textContent = text;
          parent.appendChild(e);
          return e;
        };
        m.modalEl.classList.add("ik-guard", "ik-guard--undo");
        m.modalEl.setAttribute("role", "alertdialog");
        m.modalEl.setAttribute("aria-modal", "true");
        const tid = `ik-guard-u-${this.plugin.manifest.id}`;
        m.titleEl.textContent = `Undo ${this.name} ${a.to}'s changes to your notes?`;
        m.titleEl.id = tid;
        m.modalEl.setAttribute("aria-labelledby", tid);
        const body = mk4(el, "div", "ik-guard__body");
        const lede = mk4(body, "p", "ik-guard__line", "Looking at the backup…");
        const status = mk4(body, "p", "ik-guard__status");
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        status.tabIndex = -1;
        const foot = mk4(el, "div", "ik-guard__foot");
        const actions = mk4(foot, "div", "ik-guard__actions");
        const keep = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Keep the changes");
        keep.type = "button";
        const skipBtn = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Skip the edited notes");
        skipBtn.type = "button";
        skipBtn.hidden = true;
        const go = mk4(actions, "button", "ik-btn ik-btn--marker ik-btn--sm", "Undo the changes");
        go.type = "button";
        go.disabled = true;
        let isOpen = true;
        const close = m.close.bind(m);
        m.close = () => {
          if (!this.busy && isOpen) close();
        };
        m.onClose = () => {
          isOpen = false;
          this.openNow = false;
          el.empty?.();
          done();
        };
        keep.addEventListener("click", () => m.close());
        let edited = [];
        const editedBox = mk4(body, "div", "ik-guard__edited");
        const showEdited = (list2) => {
          edited = list2;
          editedBox.textContent = "";
          skipBtn.hidden = !list2.length;
          if (!list2.length) return;
          mk4(editedBox, "p", "ik-guard__line", `${list2.length === 1 ? "This note was" : "These notes were"} edited after the update; undoing puts back the version from before it:`);
          const ul = mk4(editedBox, "ul", "ik-guard__list");
          for (const p of list2) mk4(ul, "li", "", p);
        };
        const run = (skip) => {
          go.disabled = true;
          keep.disabled = true;
          skipBtn.disabled = true;
          status.focus();
          void this.#undo(skip, new Set(edited), (t) => {
            status.textContent = t;
          }).then((r) => {
            if (r.ok) {
              const next = this.o.onUndone ? `${this.name} works the old way until you choose Continue again.` : `Restart Obsidian so ${this.name} works the old way again; it asks about the update at the next start.`;
              status.textContent = `${r.restored ?? 0} note${r.restored === 1 ? "" : "s"} put back. ${next}${r.saved ? ` The notes as they were just now are in ${r.saved}.` : ""}`;
              keep.textContent = "Close";
              keep.disabled = false;
              go.hidden = true;
              skipBtn.hidden = true;
              keep.focus();
              return;
            }
            if (r.edited) showEdited(r.edited);
            status.textContent = r.partly ? `The undo stopped: ${r.error ?? "unknown error"}. These notes may not be right: ${r.partly.join(", ")}.${r.saved ? ` Their copy from just before the undo is in ${r.saved}.` : ""} Undo again to finish it.` : r.edited ? `Nothing was undone: ${r.error ?? ""}. Look at the list again, then choose.` : `Nothing was undone: ${r.error ?? "unknown error"}.`;
            keep.disabled = false;
            go.disabled = false;
            skipBtn.disabled = false;
            keep.focus();
          });
        };
        go.addEventListener("click", () => {
          if (!go.disabled) run(/* @__PURE__ */ new Set());
        });
        skipBtn.addEventListener("click", () => {
          if (!skipBtn.disabled) run(new Set(edited));
        });
        void this.undoPlan().then((plan) => {
          const n = plan.files.size;
          lede.textContent = `This puts back ${n} note${n === 1 ? "" : "s"} as ${n === 1 ? "it was" : "they were"} before the update, from its backup. ${this.name} then works the old way until you choose Continue again. Your notes as they are now are backed up first.`;
          showEdited(plan.edited);
          if (plan.made.length) {
            mk4(body, "p", "ik-guard__line", `The update also made ${plan.made.length === 1 ? "this note; it stays" : "these notes; they stay"} as ${plan.made.length === 1 ? "it is" : "they are"}:`);
            const ul = mk4(body, "ul", "ik-guard__list");
            for (const p of plan.made) mk4(ul, "li", "", p);
          }
          body.appendChild(status);
          go.disabled = false;
        }, (e) => {
          lede.textContent = `This update cannot be undone here: ${errText(e)}.`;
        });
        m.open();
        keep.focus();
      });
    }
    // --- the badge in the plugin's views' headers -------------------------------------------------------------------
    drawBadges() {
      const ws = this.plugin.app.workspace;
      for (const type of this.o.views ?? []) {
        for (const leaf of ws?.getLeavesOfType?.(type) ?? []) {
          const root = leaf.view?.containerEl;
          const actions = root?.querySelector?.(".view-header .view-actions");
          if (!actions) continue;
          const had = actions.querySelector(".ik-guard-badge");
          if (!this.waiting) {
            had?.remove();
            continue;
          }
          if (had) continue;
          const b = newEl(actions, "button");
          b.type = "button";
          b.className = "ik-guard-badge";
          b.textContent = "Update waiting: review";
          b.addEventListener("click", () => {
            void this.open({ user: true });
          });
          actions.insertBefore(b, actions.firstChild);
        }
      }
    }
    dropBadges() {
      const ws = this.plugin.app.workspace;
      for (const type of this.o.views ?? []) for (const leaf of ws?.getLeavesOfType?.(type) ?? []) leaf.view?.containerEl?.querySelector?.(".ik-guard-badge")?.remove();
    }
    /** The quiet line under the settings page's header. */
    settingsLine(page) {
      const u = this.state?.undoing;
      if (u) {
        const stop = banner(page, { text: `An undo of ${this.name}'s update stopped partway, so some notes may be back and others not.${u.saved ? ` Your notes as they were before it are in ${u.saved}.` : ""} Undo again to finish it.`, icon: "alert-triangle" });
        stop.classList.add("ik-set-banner--quiet", "ik-guard-line");
      }
      if (!this.waiting) {
        const a = this.undoable;
        if (!a) return;
        const latest2 = a.changes.at(-1);
        if (!latest2) return;
        const undo = banner(page, { text: `${guardHeading(this.name, latest2)}. If it does not suit you, you can put your notes back as they were.`, icon: "history", action: { label: "Undo this update's changes to my notes", run: () => this.openUndo() } });
        undo.classList.add("ik-set-banner--quiet", "ik-guard-line", "ik-guard-line--undo");
        return;
      }
      const latest = this.pending.at(-1);
      if (!latest) return;
      const line = banner(page, { text: `Update waiting: ${guardHeading(this.name, latest)}. It works as before until you review it.`, icon: "info", action: { label: "Review", run: () => this.open({ user: true }) } });
      line.classList.add("ik-set-banner--quiet", "ik-guard-line");
    }
    // --- the notice --------------------------------------------------------------------------------------------------
    /** the automatic notice is queued behind another dialog (not shown yet) */
    queued = false;
    async open(o = {}) {
      if (!this.waiting || this.openNow) return;
      if (o.user) {
        this.openNow = true;
        try {
          this.plugin.app.setting?.close?.();
          const doc = mainDoc();
          for (let i = 0; doc?.body?.querySelector?.(".modal-container") && i < 10; i++) await sleep(100);
          await this.show(true);
        } catch (e) {
          console.error(e);
          this.openNow = false;
        }
        return;
      }
      if (this.queued) return;
      this.queued = true;
      const b = bus();
      const run = b.chain.then(() => this.show(false)).catch((e) => {
        console.error(e);
        this.openNow = false;
      }).finally(() => {
        this.queued = false;
      });
      b.chain = run;
      await run;
    }
    async show(now) {
      try {
        const doc = mainDoc();
        if (!now) {
          let i = 0;
          for (; doc?.body?.querySelector?.(".modal-container") && i < 300; i++) await sleep(2e3);
          if (i >= 300) return;
          if (this.openNow) return;
          this.openNow = true;
        }
        const latest = this.pending.at(-1);
        if (!latest) {
          this.openNow = false;
          return;
        }
        const Modal = kitObsidian()?.Modal;
        if (!Modal) {
          console.warn(`${this.name}: an update waits for your OK (review it in the settings)`);
          this.openNow = false;
          return;
        }
        await new Promise((done) => {
          const m = new Modal(this.plugin.app);
          const first = this.drawNotice(m, latest, done);
          m.open();
          first.focus();
        });
      } catch (e) {
        this.openNow = false;
        throw e;
      }
    }
    drawNotice(m, latest, done) {
      const el = m.contentEl, doc = docOf(el);
      const mk4 = (parent, tag, cls, text) => {
        const e = newEl(doc, tag);
        if (cls) e.className = cls;
        if (text !== void 0) e.textContent = text;
        parent.appendChild(e);
        return e;
      };
      m.modalEl.classList.add("ik-guard");
      m.modalEl.setAttribute("role", "alertdialog");
      m.modalEl.setAttribute("aria-modal", "true");
      const tid = `ik-guard-t-${this.plugin.manifest.id}`;
      m.titleEl.textContent = guardHeading(this.name, latest);
      m.titleEl.id = tid;
      m.modalEl.setAttribute("aria-labelledby", tid);
      el.empty?.();
      const body = mk4(el, "div", "ik-guard__body");
      body.id = `${tid}-d`;
      m.modalEl.setAttribute("aria-describedby", body.id);
      if (this.interrupted) mk4(body, "p", "ik-guard__line ik-guard__stopped", `The last update of ${this.name} (${this.interrupted}) stopped partway. Continue runs it again from the start; the notes as they were before it are in the first backup below.`);
      for (const c of this.pending) {
        if (this.pending.length > 1) mk4(body, "div", "ik-guard__version", guardHeading(this.name, c));
        const ul = mk4(body, "ul", "ik-guard__list");
        for (const line of c.changes) mk4(ul, "li", "", line);
      }
      mk4(body, "p", "ik-guard__meanwhile", this.blocking ? `Until you continue, ${this.name} leaves these notes as they are, and what needs the new way waits.` : `Until you continue, ${this.name} keeps working the old way.`);
      const backupEl = mk4(body, "p", "ik-guard__backup", "Making a backup of the affected notes…");
      backupEl.setAttribute("role", "status");
      backupEl.setAttribute("aria-live", "polite");
      const status = mk4(body, "p", "ik-guard__status");
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.tabIndex = -1;
      const foot = mk4(el, "div", "ik-guard__foot");
      const notes = mk4(foot, "a", "ik-guard__whatsnew", "What's new");
      notes.href = (this.o.releaseNotes ?? ((v) => releaseNotesUrl(this.plugin.manifest.id, v)))(latest.version);
      notes.target = "_blank";
      notes.rel = "noopener";
      const actions = mk4(foot, "div", "ik-guard__actions");
      const later = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Not now");
      later.type = "button";
      const go = mk4(actions, "button", "ik-btn ik-btn--marker ik-btn--sm", "Continue");
      go.type = "button";
      go.disabled = true;
      let isOpen = true;
      const close = m.close.bind(m);
      m.close = () => {
        if (!this.busy && isOpen) close();
      };
      const closeButton = m.modalEl.querySelector(".modal-close-button");
      m.onClose = () => {
        isOpen = false;
        this.openNow = false;
        if (this.waiting) this.notNow();
        el.empty?.();
        done();
      };
      later.addEventListener("click", () => m.close());
      const showBackups = () => {
        backupEl.textContent = "";
        const all = this.pending.map((c) => this.state?.backups?.[c.version]?.paths ?? []).filter((p) => p.length);
        if (!all.length) {
          backupEl.textContent = "This update changes no notes, so no backup was needed.";
          return;
        }
        mk4(backupEl, "span", "", "A backup of the affected notes was made in ");
        all.forEach((paths, i) => {
          if (i) mk4(backupEl, "span", "", " and ");
          mk4(backupEl, "code", "", paths[0] ?? "");
        });
        mk4(backupEl, "span", "", ".");
        const later2 = all.map((p) => p.slice(1)).flat();
        if (later2.length) {
          mk4(backupEl, "span", "", " Later copies: ");
          later2.forEach((p, i) => {
            if (i) mk4(backupEl, "span", "", ", ");
            mk4(backupEl, "code", "", p);
          });
          mk4(backupEl, "span", "", ".");
        }
      };
      if (this.pending.some((c) => this.state?.backups?.[c.version]?.paths.length)) showBackups();
      go.addEventListener("click", () => {
        if (go.disabled) return;
        go.disabled = true;
        later.disabled = true;
        if (closeButton) closeButton.hidden = true;
        status.focus();
        void this.#proceed((t) => {
          status.textContent = t;
        }).then((r) => {
          if (closeButton) closeButton.hidden = false;
          showBackups();
          if (r.ok) {
            status.textContent = `${this.name} ${this.version} is ready.`;
            mainWin()?.setTimeout(() => {
              if (isOpen) m.close();
            }, 900);
          } else {
            status.textContent = `The update stopped: ${r.error ?? "unknown error"}. Your notes from before are in the backup.`;
            go.textContent = "Try again";
            go.disabled = false;
            later.disabled = false;
            go.focus();
          }
        });
      });
      void this.ensureBackups().then(() => {
        showBackups();
        go.disabled = false;
      }, (e) => {
        backupEl.textContent = `The backup could not be made (${errText(e)}), so nothing will change. It asks again at the next start.`;
        backupEl.classList.add("is-bad");
      });
      return later;
    }
  };
  function updateGuard(plugin, options) {
    return new UpdateGuardImpl(plugin, options);
  }
  registerHeaderHook((page, pluginId) => {
    GUARDS.get(pluginId)?.settingsLine(page);
  });

  // kit/index.ts
  var kitVersion = "1.15.0";
  var SCHEMA_PATH = "_System/schema.json";
  var DAILY_TYPE = "scratchpad";
  var LEGACY_FOLDERS = {
    "00 Inbox": ["01 Inbox"],
    "01 Daily Notes": ["00 Daily Notes", "00 Daily Scratchpad"],
    "02 Journal": ["03 Journal"],
    "03 My Life": ["02 My Life"]
  };
  var DEFAULT_PALETTE = {
    input: "#5271FC",
    control: "#52F49A",
    output: "#FD63FF",
    refine: "#F8A73E",
    teams: "#8863F3"
  };
  var HEX = /^#[0-9a-f]{3,8}$/i;
  var clean = (p) => typeof p === "string" ? p.trim().replace(/^\/+|\/+$/g, "") : "";
  var isObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  function defaultSchema() {
    return JSON.parse(JSON.stringify(DEFAULT_SCHEMA));
  }
  function parseSchema(text) {
    if (!text) return null;
    try {
      const s = JSON.parse(text);
      return isObject(s) && isObject(s.types) ? s : null;
    } catch {
      return null;
    }
  }
  function folderIn(schema, type) {
    return clean(schema.types?.[type]?.folder ?? null) || null;
  }
  function folderVariants(path) {
    const p = clean(path);
    const [top = "", ...rest] = p.split("/");
    for (const [now, before] of Object.entries(LEGACY_FOLDERS)) {
      const names = [now, ...before];
      if (!names.includes(top)) continue;
      const tail = rest.length ? `/${rest.join("/")}` : "";
      return [p, ...names.filter((n) => n !== top).map((n) => n + tail)];
    }
    return [p];
  }
  function stageIn(schema, path) {
    if (!clean(path)) return null;
    for (const v of folderVariants(path)) {
      for (const [key, st] of Object.entries(schema.stages ?? {})) {
        if ((st?.folders ?? []).some((f) => {
          const c = clean(f);
          return !!c && (v === c || v.startsWith(`${c}/`));
        })) return key;
      }
    }
    return null;
  }
  function paletteIn(schema) {
    const out = {};
    for (const [k, st] of Object.entries(schema.stages ?? {})) if (typeof st?.color === "string" && HEX.test(st.color)) out[k] = st.color;
    for (const [k, hex] of Object.entries(schema.palette ?? {})) if (typeof hex === "string" && HEX.test(hex)) out[k] = hex;
    return out;
  }
  var colour = (key, hex) => ({ key, hex, textVar: key ? `var(--ik-place-${key}, ${hex})` : hex });
  function typeColorIn(schema, type, lights = DEFAULT_PALETTE) {
    const own = paletteIn(schema);
    const pal = { ...lights, ...own };
    for (let t = type, depth = 0; t && depth < 10; depth++) {
      const spec = schema.types?.[t];
      if (!spec) return null;
      const c = typeof spec.color === "string" ? spec.color.trim() : "";
      if (c && !HEX.test(c) && pal[c]) return colour(c, pal[c]);
      if (c && HEX.test(c)) {
        const h = c.toLowerCase();
        const key = Object.keys(own).find((k) => own[k]?.toLowerCase() === h) ?? Object.keys(lights).find((k) => lights[k]?.toLowerCase() === h) ?? null;
        return colour(key, c);
      }
      if (spec.extends && schema.types[spec.extends]) {
        t = spec.extends;
        continue;
      }
      const st = stageIn(schema, spec.folder ?? null);
      return st && pal[st] ? colour(st, pal[st]) : null;
    }
    return null;
  }
  function dailyFolderIn(o) {
    const lead = [o.core, o.schema].map(clean).filter(Boolean);
    const also = clean(o.also);
    const home2 = folderIn(DEFAULT_SCHEMA, DAILY_TYPE) ?? "";
    const chain = [...lead, ...also ? [also] : [], ...folderVariants(home2)];
    for (const c of chain) if (c && o.exists(c)) return c;
    return lead[0] ?? (also || home2);
  }
  function isTemplatePath(path, templatesFolder) {
    const p = clean(path), t = clean(templatesFolder);
    return p.startsWith("_System/") || !!t && p.startsWith(`${t}/`);
  }
  var loose = (app) => app;
  var cache = /* @__PURE__ */ new WeakMap();
  function entryOf(app, path) {
    let byPath = cache.get(app);
    if (!byPath) {
      byPath = /* @__PURE__ */ new Map();
      cache.set(app, byPath);
    }
    let e = byPath.get(path);
    if (!e) {
      e = { schema: defaultSchema(), from: "built in", stamp: null, loading: null, listeners: /* @__PURE__ */ new Set() };
      byPath.set(path, e);
    }
    return e;
  }
  var fileAt = (app, path) => loose(app).vault?.getAbstractFileByPath?.(path) ?? null;
  var stampOf = (app, path) => {
    const f = fileAt(app, path);
    return f ? `${f.stat?.mtime ?? 0}:${f.stat?.size ?? 0}` : "none";
  };
  async function readSchema(app, path) {
    const adapter = loose(app).vault?.adapter;
    try {
      if (adapter?.exists && adapter.read && await adapter.exists(path)) {
        const s = parseSchema(await adapter.read(path));
        if (s) return { schema: s, from: path };
        console.warn(`ICOR kit: ${path} is not a schema; the built-in one is used`);
      }
    } catch (e) {
      console.warn(`ICOR kit: ${path} could not be read; the built-in one is used`, e);
    }
    return { schema: defaultSchema(), from: "built in" };
  }
  function loadSchema(app, path = SCHEMA_PATH, force = false) {
    const e = entryOf(app, path);
    if (e.loading) return force ? e.loading.then(() => loadSchema(app, path, true)) : e.loading;
    const stamp = stampOf(app, path);
    if (!force && e.stamp === stamp) return Promise.resolve(e.schema);
    e.loading = readSchema(app, path).then(({ schema, from }) => {
      e.schema = schema;
      e.from = from;
      e.stamp = stamp;
      e.loading = null;
      for (const cb of e.listeners) {
        try {
          cb(schema);
        } catch (err) {
          console.error("ICOR kit: a schema listener failed", err);
        }
      }
      return schema;
    });
    return e.loading;
  }
  function schemaOf(app, path = SCHEMA_PATH) {
    const e = entryOf(app, path);
    if (!e.loading && e.stamp !== stampOf(app, path)) void loadSchema(app, path);
    return e.schema;
  }
  function schemaSource(app, path = SCHEMA_PATH) {
    return entryOf(app, path).from;
  }
  function onSchemaChange(app, cb, path = SCHEMA_PATH) {
    const e = entryOf(app, path);
    e.listeners.add(cb);
    return () => {
      e.listeners.delete(cb);
    };
  }
  function watchSchema(app, owner, path = SCHEMA_PATH) {
    const vault = loose(app).vault;
    if (!vault?.on) return;
    const hit = (f, old) => {
      if (f?.path === path || old === path) void loadSchema(app, path, true);
    };
    for (const name of ["modify", "create", "delete", "rename"]) owner.registerEvent(vault.on(name, hit));
  }
  var coreOption = (app, plugin, key) => {
    const v = loose(app).internalPlugins?.getPluginById?.(plugin)?.instance?.options?.[key];
    return typeof v === "string" && v.trim() ? v.trim() : null;
  };
  function coreDailyFolder(app) {
    return coreOption(app, "daily-notes", "folder");
  }
  function coreDailyFormat(app) {
    return coreOption(app, "daily-notes", "format");
  }
  function dailySide(plugin) {
    return dailySideWith(plugin, { version: kitVersion, dailyFolder: (app) => dailyFolder(app), typeOf: (app, path) => typeOf(app, path), dailyFormat: coreDailyFormat });
  }
  function contextHost(plugin) {
    const dateOf = dailyDateOfWith(plugin.app, { dailyFolder: (app) => dailyFolder(app), typeOf: (app, path) => typeOf(app, path), dailyFormat: coreDailyFormat });
    contextHostWith(plugin, { version: kitVersion, dateOf, todayKey: (now) => {
      const d = now ?? /* @__PURE__ */ new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    } });
  }
  function contextPart(plugin, spec) {
    return contextPartWith(plugin, kitVersion, spec);
  }
  function nameSleepingTabs(app, names, later = true) {
    const ws = app.workspace;
    if (!ws || typeof ws.getLeavesOfType !== "function") return 0;
    let n = 0;
    for (const [type, name] of Object.entries(names)) {
      for (const leaf of ws.getLeavesOfType(type)) {
        const v = leaf?.view;
        if (!leaf?.isDeferred || !v || typeof v.title !== "string" || typeof v.icon !== "string") continue;
        if (v.title !== type && v.icon !== "lucide-ghost" && v.icon !== "ghost") continue;
        let to = null;
        try {
          to = typeof name === "function" ? name(v.state && typeof v.state === "object" ? v.state : {}) : name;
        } catch {
          to = null;
        }
        if (!to || !to.title) continue;
        v.title = to.title;
        v.icon = to.icon;
        leaf.updateHeader?.();
        n++;
      }
    }
    if (n) ws.requestSaveLayout?.();
    const w = later ? mainWin() : null;
    if (w) for (const ms of [800, 3e3]) w.setTimeout(() => nameSleepingTabs(app, names, false), ms);
    return n;
  }
  function typeOf(app, file) {
    const path = typeof file === "string" ? file : file?.path;
    if (!path || isTemplatePath(path, coreOption(app, "templates", "folder"))) return null;
    const f = typeof file === "string" ? fileAt(app, file) : file;
    const t = f ? loose(app).metadataCache?.getFileCache?.(f)?.frontmatter?.type : null;
    return typeof t === "string" && t.trim() ? t.trim() : null;
  }
  function folderOf(app, type, path = SCHEMA_PATH) {
    const f = folderIn(schemaOf(app, path), type);
    if (!f) return null;
    return folderVariants(f).find((v) => !!fileAt(app, v)) ?? f;
  }
  function stageOfFolder(app, folderOrNote, path = SCHEMA_PATH) {
    return stageIn(schemaOf(app, path), folderOrNote);
  }
  function typeColor(app, type, path = SCHEMA_PATH) {
    return typeColorIn(schemaOf(app, path), type);
  }
  function dailyFolder(app, path = SCHEMA_PATH) {
    return dailyFolderIn({
      core: coreDailyFolder(app),
      schema: folderIn(schemaOf(app, path), DAILY_TYPE),
      exists: (p) => !!fileAt(app, p)
    });
  }
  function kitFor(app, owner, path = SCHEMA_PATH) {
    if (owner) watchSchema(app, owner, path);
    return {
      version: kitVersion,
      schema: () => schemaOf(app, path),
      load: (force = false) => loadSchema(app, path, force),
      source: () => schemaSource(app, path),
      onChange: (cb) => onSchemaChange(app, cb, path),
      typeOf: (file) => typeOf(app, file),
      folderOf: (type) => folderOf(app, type, path),
      stageOfFolder: (p) => stageOfFolder(app, p, path),
      typeColor: (type) => typeColor(app, type, path),
      dailyFolder: () => dailyFolder(app, path)
    };
  }
  var BADGE_SIZES = {
    20: { radius: 5, icon: 12 },
    24: { radius: 6, icon: 14 },
    28: { radius: 7, icon: 16 },
    40: { radius: 10, icon: 22 }
  };
  var BADGE_STATES = {
    plain: { fill: 16, edge: 40, icon: 100, glow: 0 },
    lit: { fill: 16, edge: 64, icon: 100, glow: 24 },
    quiet: { fill: 10, edge: 26, icon: 88, glow: 0 }
  };
  var BADGE_FILL = BADGE_STATES.plain.fill;
  var BADGE_EDGE = BADGE_STATES.plain.edge;
  var PAPER_PALETTE = {
    input: "#2C47C9",
    control: "#13794A",
    output: "#A0259F",
    refine: "#9A5A06",
    teams: "#5B3AC0"
  };
  var BADGE_FALLBACK_ICON = "file-text";
  function iconIn(schema, type) {
    for (let t = type, depth = 0; t && depth < 10; depth++) {
      const spec = schema.types?.[t];
      if (!spec) return null;
      if (typeof spec.icon === "string" && spec.icon.trim()) return spec.icon.trim();
      t = spec.extends;
    }
    return null;
  }
  var SIZES = [20, 24, 28, 40];
  var toSize = (n) => {
    const v = Number(n);
    if (!Number.isFinite(v)) return 28;
    return SIZES.reduce((best, s) => Math.abs(s - v) < Math.abs(best - v) ? s : best, 28);
  };
  function typeBadgeLook(schema, type, size = 28) {
    const s = toSize(size), dims = BADGE_SIZES[s];
    const spec = type ? schema.types?.[type] : void 0;
    const c = spec ? typeColorIn(schema, type) : null;
    const label = typeof spec?.label === "string" && spec.label.trim() ? spec.label.trim() : type;
    const ink = c ? c.key ? `var(--ik-place-${c.key}, ${c.hex})` : c.hex : "";
    const paperHex = c?.key ? PAPER_PALETTE[c.key] : void 0;
    const paper = c ? c.key ? `var(--ik-place-${c.key}, ${paperHex ?? `color-mix(in srgb, ${c.hex} 62%, #090A0C)`})` : `color-mix(in srgb, ${c.hex} 62%, #090A0C)` : "";
    return {
      type,
      known: !!spec,
      label,
      icon: (spec ? iconIn(schema, type) : null) ?? BADGE_FALLBACK_ICON,
      size: s,
      radius: dims.radius,
      iconSize: dims.icon,
      key: c?.key ?? null,
      hex: c?.hex ?? null,
      ink,
      paper
    };
  }
  function typeBadge(el, o) {
    const schema = o.schema ?? (o.app ? schemaOf(o.app) : defaultSchema());
    const look = typeBadgeLook(schema, o.type, o.size ?? 28);
    const b = newEl(el, "span");
    const cls = ["ik-badge", `ik-badge--${look.size}`];
    if (!look.ink) cls.push("is-neutral");
    if (o.state === "lit" || o.state === "quiet") cls.push(`is-${o.state}`);
    if (o.dashed) cls.push("is-dashed");
    if (o.cls) cls.push(o.cls);
    b.className = cls.join(" ");
    if (look.type) b.setAttribute("data-type", look.type);
    if (look.ink) b.style.setProperty("--ik-badge-ink", look.ink);
    if (look.paper) b.style.setProperty("--ik-badge-paper", look.paper);
    if (o.label === false || !look.label) b.setAttribute("aria-hidden", "true");
    else {
      b.setAttribute("role", "img");
      b.setAttribute("aria-label", look.label);
      b.setAttribute("title", look.label);
    }
    drawIcon(b, o.icon ?? look.icon);
    el.appendChild(b);
    return b;
  }
  function objectAvatar(el, o) {
    const schema = o.schema ?? schemaOf(o.app);
    const type = o.type ?? typeOf(o.app, o.file ?? null) ?? "";
    const size = o.size ?? 28;
    const badge = () => typeBadge(el, { type, size, schema, state: o.state, label: o.label === false ? false : void 0, cls: o.cls });
    const shape = avatarShapeIn(schema, type);
    const src = shape ? avatarSrc(o.app, o.file) : null;
    if (!shape || !src) return badge();
    const doc = docOf(el);
    const box = newEl(doc, "span");
    box.className = ["ik-avatar", `is-${shape}`, o.cls ?? ""].filter(Boolean).join(" ");
    box.style.setProperty("--ik-avatar-size", `${size}px`);
    if (shape === "square") box.style.setProperty("--ik-avatar-radius", `${avatarRadius(size)}px`);
    box.setAttribute("data-type", type);
    const name = typeof o.label === "string" ? o.label : "";
    if (o.label === false || !name) box.setAttribute("aria-hidden", "true");
    else {
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", name);
    }
    const img = newEl(doc, "img");
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.src = src;
    img.addEventListener("error", () => {
      const holder = newEl(doc, "span");
      box.replaceWith(holder);
      const b = typeBadge(holder, { type, size, schema, state: o.state, label: o.label === false ? false : void 0, cls: o.cls });
      holder.replaceWith(b);
    }, { once: true });
    box.appendChild(img);
    el.appendChild(box);
    return box;
  }
  return __toCommonJS(index_exports);
})();
/* ICOR kit: END */


// src/host.js
var import_obsidian = require("obsidian");
IcorKit.useObsidian({ Setting: import_obsidian.Setting, Modal: import_obsidian.Modal, setIcon: import_obsidian.setIcon, setTooltip: import_obsidian.setTooltip, FuzzySuggestModal: import_obsidian.FuzzySuggestModal, Menu: import_obsidian.Menu, Platform: import_obsidian.Platform });

// src/constants.js
var BASE_URL = "https://app.myicor.com";
var SITE_URL = "https://myicor.com";
var MCP_URL = BASE_URL + "/api/mcp";
var AUTHORIZE_URL = BASE_URL + "/mcp/authorize";
var TOKEN_URL = BASE_URL + "/api/oauth/token";
var REGISTER_URL = BASE_URL + "/api/oauth/register";
var OAUTH_SCOPE = "mcp:read mcp:tools mcp:progress mcp:inner-circle";
var VIEW_TYPE = "myicor-dashboard";
var AUTH_TIMEOUT_MS = 5 * 60 * 1e3;
var REFLECTIONS_FOLDER = "notes";
var REFLECTIONS_SUBDIR = "ICOR Journey Notes";

// src/mark.js
var MARK_VIEWBOX = "0 0 240 155.5";
var MARK_PATH = "M10 75.4C9.9 82.5 10.7 90.8 12.1 97.3C13.6 103.8 16 110.1 18.8 114.4C21.5 118.8 25.1 121.8 28.6 123.5C32.2 125.1 36.2 125.2 40.2 124.3C44.3 123.5 48.4 121.4 52.8 118.5C57.2 115.6 61.7 111.8 66.8 107.1C71.9 102.3 77.3 96.6 83.5 90.2C89.7 83.7 96.6 76.1 103.9 68.6C111.2 61.2 119.4 52.7 127.4 45.5C135.5 38.3 144.1 30.8 152.1 25.4C160.1 20 168.2 15.4 175.3 12.9C182.5 10.4 189.2 9.5 195.1 10.3C200.9 11.1 206.1 13.8 210.5 17.6C214.9 21.5 218.5 27 221.4 33.2C224.3 39.4 226.5 46.9 227.9 54.6C229.4 62.2 230.1 70.8 230 78.8C229.9 86.9 229.1 95.4 227.6 102.9C226.1 110.4 223.8 117.7 220.8 123.6C217.9 129.5 214.3 134.8 210 138.4C205.7 142 200.7 144.5 195 145.2C189.3 146 182.9 145.2 175.9 142.9C169 140.5 161.2 136.3 153.4 131.1C145.6 125.9 137.1 118.8 129.1 111.7C121.1 104.6 112.8 96.1 105.4 88.5C97.9 80.9 90.7 72.9 84.3 66.3C77.9 59.6 72.1 53.5 66.8 48.6C61.5 43.8 56.9 39.9 52.5 37C48 34.1 44 32.1 40.1 31.2C36.2 30.2 32.5 30.1 29.1 31.4C25.6 32.7 22.3 35.1 19.6 38.9C16.8 42.8 14.3 48.2 12.7 54.3C11.2 60.4 10.1 68.2 10 75.4Z";
var MARK_WEIGHT = { small: 20, medium: 18, large: 13.5 };
var MARK_SVG = '<svg viewBox="' + MARK_VIEWBOX + '" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="' + MARK_PATH + '" stroke="currentColor" stroke-width="' + MARK_WEIGHT.large + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
function drawMark(parent, weight = MARK_WEIGHT.small) {
  const svg = parent.createSvg("svg", { attr: { viewBox: MARK_VIEWBOX, fill: "none", "aria-hidden": "true", focusable: "false" } });
  svg.createSvg("path", {
    attr: {
      d: MARK_PATH,
      stroke: "currentColor",
      "stroke-width": String(weight),
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      fill: "none"
    }
  });
  return svg;
}

// src/settings-tab.js
var import_obsidian2 = require("obsidian");

// src/home-model.js
var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var JOURNEY_SLUGS = ["digital-note-taking-like-a-pro", "pkm", "task-management", "automation"];
var HOME_PLACES = [
  { place: "kickstart", label: "ICOR Kickstart", path: "/kickstart", line: "The foundations, free for every member.", slugs: ["kickstart", "icor-kickstart"], note: "Your steps are on app.myicor.com" },
  { place: "journey", label: "ICOR Journey", path: "/journey", line: "Your own system: Input, Control, Output, Refine.", slugs: JOURNEY_SLUGS, note: "Your progress is on app.myicor.com" },
  { place: "teams", label: "ICOR Teams", path: "/teams", line: "The same system, run as a team.", slugs: ["icor-teams"], fallbackSlugs: ["project-management"], note: "Your progress is on app.myicor.com" },
  { place: "aynic", label: "ICOR AI", text: "AI", path: "/icorai", line: "Make AI work inside your system.", tag: "Soon", note: "Opening soon: 49 lessons in seven modules" },
  { place: "coaching", label: "ICOR Coaching", path: "/coaching", line: "Live with Tom and Paco, every week.", tag: "Inner Circle", note: "The next sessions and every recording are on app.myicor.com" },
  { place: "build", label: "ICOR Build", path: "/build", line: "Your own tools, built with AI: in Obsidian, or from scratch.", tag: "Optional", build: true, note: "Your build is on app.myicor.com" }
];
var HOME_ELSEWHERE = [
  { icon: "at-sign", title: "Mentions and replies", sub: "Your inbox", path: "/inbox" },
  { icon: "calendar", title: "Coming up", sub: "The next events and coaching sessions", path: "/events" },
  { icon: "vote", title: "This week’s poll", sub: "Polls", path: "/polls" }
];
function courseSlugOf(c) {
  const m = /\/courses\/([^/?#]+)/.exec(String(c && c.url || ""));
  return m ? m[1] : String(c && c.slug || "");
}
function courseProgress(courses, slugs) {
  const list = (courses || []).filter((c) => (slugs || []).includes(courseSlugOf(c)));
  let done = 0, total = 0;
  for (const c of list) {
    const t = Number(c.required_lesson_count) || Number(c.lesson_count) || 0;
    const d = Number(c.completed_required_lessons != null ? c.completed_required_lessons : c.completed_lessons) || 0;
    total += t;
    done += Math.max(0, Math.min(d, t));
  }
  return total ? { done, total } : null;
}
function buildProgress(text) {
  const src = String(text || "");
  const cut = src.indexOf("\n## Moved to");
  let done = 0, total = 0;
  for (const line of (cut >= 0 ? src.slice(0, cut) : src).split("\n")) {
    if (!/^- \S+ · /.test(line)) continue;
    total += 1;
    if (/ \(built\):/.test(line)) done += 1;
  }
  return total ? { done, total } : null;
}
function byUs(r) {
  return /tom|paco/i.test(String(r && r.author || "Tom & Paco"));
}
function newestFromUs(resources) {
  const list = (resources || []).filter(byUs);
  const pick = (re) => list.find((r) => re.test(String(r.type || "")));
  return [pick(/video/i), pick(/article/i), pick(/podcast/i)].filter(Boolean);
}
function nextCourse(courses) {
  const order = [...JOURNEY_SLUGS, "icor-teams"];
  for (const slug of order) {
    const c = (courses || []).find((x) => courseSlugOf(x) === slug);
    if (c && (Number(c.progress_percent) || 0) < 100) return c;
  }
  return null;
}
function homeModel(data) {
  const d = data || {};
  const courses = d.courses && d.courses.courses || [];
  const cards = HOME_PLACES.map((p) => {
    let meter = null;
    if (p.build) meter = buildProgress(d.buildOutline);
    else if (p.slugs) meter = courseProgress(courses, p.slugs) || (p.fallbackSlugs ? courseProgress(courses, p.fallbackSlugs) : null);
    let count = meter ? meter.done + " of " + meter.total + (p.build ? " built" : " done") : null;
    let frac = meter ? meter.done / meter.total : null;
    const pct = d.journey && d.journey.journey_complete_percent;
    if (!meter && p.place === "journey" && typeof pct === "number" && pct >= 0 && pct <= 100) {
      frac = pct / 100;
      count = Math.round(pct) + "% of the journey";
    }
    return {
      place: p.place,
      label: p.label,
      text: p.text || null,
      line: p.line,
      tag: p.tag || null,
      url: BASE_URL + p.path,
      frac,
      count,
      note: count ? null : p.note
    };
  });
  return {
    cards,
    newest: newestFromUs(d.latest && d.latest.resources),
    next: nextCourse(courses),
    elsewhere: HOME_ELSEWHERE.map((e) => ({ icon: e.icon, title: e.title, sub: e.sub, url: BASE_URL + e.path }))
  };
}
var JOURNEY_STAGES = ["input", "control", "output", "refine"];
var CONNECT_API_VERSION = "1";
function journeyModel(home, signedIn, lessonsOf) {
  const none = { signedIn: !!signedIn, stage: null, currentLesson: null, growthAssignment: null };
  if (!signedIn || !home || typeof home !== "object") return none;
  const j = home.journey && typeof home.journey === "object" ? home.journey : {};
  const courses = home.courses && home.courses.courses || [];
  const text = (v) => typeof v === "string" && v.trim() ? v.trim() : null;
  let stage = [j.current_stage, j.stage].map((v) => String(v || "").trim().toLowerCase()).find((v) => JOURNEY_STAGES.includes(v)) || null;
  if (!stage) {
    const listed = JOURNEY_SLUGS.map((slug) => courses.find((c) => courseSlugOf(c) === slug) || null);
    const open = listed.findIndex((c) => c && (Number(c.progress_percent) || 0) < 100);
    if (open >= 0) stage = JOURNEY_STAGES[open];
    else if (listed.every(Boolean)) stage = JOURNEY_STAGES[JOURNEY_STAGES.length - 1];
  }
  let currentLesson = null;
  const sl = j.current_lesson || j.next_lesson;
  if (sl && typeof sl === "object" && text(sl.title || sl.name)) currentLesson = { title: text(sl.title || sl.name), url: text(sl.url) };
  if (!currentLesson) {
    const course = nextCourse(courses);
    if (course) {
      const payload = typeof lessonsOf === "function" ? lessonsOf(course.id) : null;
      const next = payload && Array.isArray(payload.lessons) ? payload.lessons.find((l) => l && !l.completed) : null;
      currentLesson = next && text(next.title) ? { title: text(next.title), url: text(next.url) || text(course.url) } : text(course.name) ? { title: text(course.name), url: text(course.url) } : null;
    }
  }
  let growthAssignment = null;
  const ga = j.growth_assignment || j.current_growth_assignment || j.next_growth_assignment;
  if (ga && typeof ga === "object" && text(ga.title || ga.name || ga.question_text)) {
    growthAssignment = { title: text(ga.title || ga.name || ga.question_text), done: !!(ga.done || ga.completed || ga.is_completed || ga.answered) };
  }
  return { signedIn: true, stage, currentLesson, growthAssignment };
}
function shortDate(v) {
  const t = v ? new Date(v) : null;
  return t && !isNaN(t) ? t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
}

// src/secrets.js
var SECRET_ID_PREFIX = "icor-for-life-connect-";
var SECRET_FIELDS = {
  access_token: { id: SECRET_ID_PREFIX + "access-token", env: "MYICOR_ACCESS_TOKEN", label: "Access token" },
  refresh_token: { id: SECRET_ID_PREFIX + "refresh-token", env: "MYICOR_REFRESH_TOKEN", label: "Refresh token" }
};
var SECRET_FIELD_NAMES = Object.keys(SECRET_FIELDS);
var SECRETS_BACKENDS = ["secret-storage", "env-file"];
var DEFAULT_ENV_FILE_PATH = ".icor-for-life/.env";
var LEGACY_ENV_FILE_PATH = "06 AI Team/AI Team Knowledge/.env";
var BACKEND_LABELS = {
  "secret-storage": "Obsidian's keychain",
  "env-file": "the env file"
};
function secretStorageUsable(storage) {
  return !!(storage && typeof storage.getSecret === "function" && typeof storage.setSecret === "function");
}
function defaultSecretsBackend(app) {
  return secretStorageUsable(app && app.secretStorage) ? "secret-storage" : "env-file";
}
function effectiveSecretsBackend(choice, app) {
  return SECRETS_BACKENDS.includes(choice) ? choice : defaultSecretsBackend(app);
}
function normalizeEnvFilePath(v) {
  const raw = String(v == null ? "" : v).trim().replace(/\\/g, "/");
  if (!raw) return { ok: false, path: "", error: "Enter a path inside the vault, for example " + DEFAULT_ENV_FILE_PATH + "." };
  if (/^([a-zA-Z]:)?\//.test(raw) || raw.startsWith("~")) return { ok: false, path: "", error: "The path is relative to the vault root, not an absolute path." };
  const parts = raw.split("/").filter((p) => p !== "" && p !== ".");
  if (parts.some((p) => p === "..")) return { ok: false, path: "", error: 'The path must stay inside the vault (no "..").' };
  if (!parts.length) return { ok: false, path: "", error: "Enter a file name, not a folder." };
  return { ok: true, path: parts.join("/"), error: "" };
}
function adoptEnvFilePath(v) {
  const p = normalizeEnvFilePath(v).path;
  return !p || p === LEGACY_ENV_FILE_PATH ? DEFAULT_ENV_FILE_PATH : p;
}
function legacyEnvFileFor(path) {
  return path === DEFAULT_ENV_FILE_PATH ? LEGACY_ENV_FILE_PATH : "";
}
function envLineEnding(text) {
  return text.indexOf("\r\n") >= 0 ? "\r\n" : "\n";
}
function parseEnvLine(line) {
  const raw = line.endsWith("\r") ? line.slice(0, -1) : line;
  if (!raw.trim() || raw.trimStart().startsWith("#")) return null;
  const eq = raw.indexOf("=");
  if (eq < 0) return null;
  const key = raw.slice(0, eq).trim();
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) return null;
  return { key, value: raw.slice(eq + 1).trim() };
}
function parseEnvFile(text) {
  const out = /* @__PURE__ */ Object.create(null);
  for (const line of String(text || "").split("\n")) {
    const kv = parseEnvLine(line);
    if (kv && !(kv.key in out)) out[kv.key] = kv.value;
  }
  return out;
}
function upsertEnvLine(text, key, value) {
  const src = String(text || "");
  const v = String(value == null ? "" : value);
  if (/[\r\n]/.test(v)) throw new Error("an env value cannot contain a line break");
  const lines = src.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const kv = parseEnvLine(lines[i]);
    if (!kv || kv.key !== key) continue;
    const cr = lines[i].endsWith("\r") ? "\r" : "";
    lines[i] = key + "=" + v + cr;
    return lines.join("\n");
  }
  if (!v) return src;
  const eol = envLineEnding(src);
  if (src === "") return key + "=" + v + eol;
  return src + (src.endsWith("\n") ? "" : eol) + key + "=" + v + eol;
}
function splitPlaintextTokens(tokens) {
  if (!tokens || typeof tokens !== "object") return null;
  const secrets = {};
  let any = false;
  for (const f of SECRET_FIELD_NAMES) {
    const v = typeof tokens[f] === "string" ? tokens[f].trim() : "";
    if (!v) continue;
    secrets[f] = v;
    any = true;
  }
  if (!any) return null;
  const meta = {};
  for (const k of Object.keys(tokens)) if (!SECRET_FIELDS[k]) meta[k] = tokens[k];
  return { meta, secrets };
}
function persistableData(data) {
  const out = Object.assign({}, data || {});
  if (out.tokens && typeof out.tokens === "object") {
    const meta = {};
    for (const k of Object.keys(out.tokens)) if (!SECRET_FIELDS[k]) meta[k] = out.tokens[k];
    out.tokens = meta;
  }
  return out;
}
var KeychainBackend = class {
  constructor(storage) {
    if (!secretStorageUsable(storage)) throw new Error("Obsidian's keychain needs Obsidian 1.11.4 or newer");
    this.storage = storage;
  }
  get name() {
    return "secret-storage";
  }
  async read() {
    const out = {};
    for (const f of SECRET_FIELD_NAMES) {
      let v = null;
      try {
        v = this.storage.getSecret(SECRET_FIELDS[f].id);
      } catch (e) {
        v = null;
      }
      out[f] = typeof v === "string" ? v.trim() : "";
    }
    return out;
  }
  /* setSecret throws on a bad id and never carries a value in the message.
     A blank clears: through deleteSecret, which is undocumented in
     obsidian.d.ts and feature-detected (it exists in the 1.13.7 bundle, not
     in the API typings), else by writing '' to an entry that exists; an id
     the store does not hold is left unwritten, so a disconnect never
     creates empty entries. */
  async write(values) {
    for (const f of SECRET_FIELD_NAMES) {
      if (!(f in values)) continue;
      const id = SECRET_FIELDS[f].id;
      const v = String(values[f] == null ? "" : values[f]).trim();
      if (v) {
        this.storage.setSecret(id, v);
        continue;
      }
      if (typeof this.storage.deleteSecret === "function") {
        this.storage.deleteSecret(id);
        continue;
      }
      let cur = null;
      try {
        cur = this.storage.getSecret(id);
      } catch (e) {
        cur = null;
      }
      if (typeof cur === "string" && cur !== "") this.storage.setSecret(id, "");
    }
  }
};
var EnvFileBackend = class {
  constructor(adapter, path, fallback) {
    this.adapter = adapter;
    this.path = path;
    this.fallback = fallback === void 0 ? legacyEnvFileFor(path) : fallback || "";
    if (this.fallback === this.path) this.fallback = "";
  }
  get name() {
    return "env-file";
  }
  /* { active, onLegacy, legacyExists }: the file in use and whether it is
     the old one. Never reads a byte of either file. */
  async locate() {
    if (!this.path) return { active: "", onLegacy: false, legacyExists: false };
    const legacyExists = !!this.fallback && !!await this.adapter.exists(this.fallback);
    const onLegacy = legacyExists && !await this.adapter.exists(this.path);
    return { active: onLegacy ? this.fallback : this.path, onLegacy, legacyExists };
  }
  /* The folder a new file goes in, made when missing (the adapter's mkdir
     makes every level). */
  async ensureParent(p) {
    const dir = p.indexOf("/") >= 0 ? p.slice(0, p.lastIndexOf("/")) : "";
    if (!dir || typeof this.adapter.mkdir !== "function") return;
    if (await this.adapter.exists(dir)) return;
    await this.adapter.mkdir(dir);
  }
  async readText() {
    if (!this.path) return null;
    const { active } = await this.locate();
    if (!await this.adapter.exists(active)) return null;
    return await this.adapter.read(active);
  }
  async read() {
    const env = parseEnvFile(await this.readText() || "");
    const out = {};
    for (const f of SECRET_FIELD_NAMES) out[f] = env[SECRET_FIELDS[f].env] || "";
    return out;
  }
  async write(values) {
    if (!this.path) throw new Error("no env file path is set");
    const { active } = await this.locate();
    const current = await this.readText();
    let text = current || "";
    let any = false;
    for (const f of SECRET_FIELD_NAMES) {
      if (!(f in values)) continue;
      const v = String(values[f] == null ? "" : values[f]).trim();
      if (v) any = true;
      text = upsertEnvLine(text, SECRET_FIELDS[f].env, v);
    }
    if (current == null && !any) return;
    if (current == null) await this.ensureParent(active);
    if (text !== current) await this.adapter.write(active, text);
  }
  /* The one-time copy to the new place: the old bytes unchanged, read back
     before they are trusted. The old file stays. 'moved', 'already' (the
     new file exists), 'none' (no old file); throws on a failed copy, with a
     message that carries no value. */
  async adoptLegacy() {
    if (!this.path || !this.fallback) return "none";
    if (await this.adapter.exists(this.path)) return "already";
    if (!await this.adapter.exists(this.fallback)) return "none";
    const text = await this.adapter.read(this.fallback);
    await this.ensureParent(this.path);
    await this.adapter.write(this.path, text);
    if (await this.adapter.read(this.path) !== text) throw new Error("the copy did not read back the same");
    return "moved";
  }
  /* The old copy to the trash (the system trash, else the vault's .trash),
     only once the new file is there to read. True when it went. */
  async trashLegacy() {
    if (!this.path || !this.fallback) return false;
    if (!await this.adapter.exists(this.path) || !await this.adapter.exists(this.fallback)) return false;
    if (typeof this.adapter.trashSystem === "function" && await this.adapter.trashSystem(this.fallback)) return true;
    if (typeof this.adapter.trashLocal === "function") {
      await this.adapter.trashLocal(this.fallback);
      return true;
    }
    return false;
  }
};
function secretStatusText(where, backend) {
  const places = [];
  if (where["secret-storage"]) places.push("Obsidian's keychain");
  if (where["env-file"]) places.push("the env file");
  if (where["data-json"]) places.push("data.json in plain text (it will move on the next load)");
  const inUse = where[backend] ? "" : " Not set in " + BACKEND_LABELS[backend] + ", which is the backend in use.";
  if (!places.length) return "Not set.";
  return "Stored in " + places.join(" and ") + "." + inUse;
}

// src/settings-tab.js
var CONNECT_COPY = {
  head: { title: "Connect", lede: "Your myICOR account inside your vault." },
  links: [
    { label: "How it works", href: "https://myicor.com/obsidian" },
    { label: "What's new", href: "https://github.com/myICOR/icor-for-life-connect/releases" }
  ],
  start: { name: "Start here" },
  account: {
    name: "myICOR",
    off: "Not connected",
    offPhone: "Not connected · connect once on your computer",
    checking: "Waiting for you to sign in in your browser…",
    expired: "Your sign-in ran out. Connect again to carry on.",
    connect: "Connect to myICOR",
    again: "Connect again",
    sync: "Sync now",
    noAccount: "No account yet?",
    site: { text: "myicor.com", href: SITE_URL },
    manage: { label: "Open app.myicor.com", href: BASE_URL },
    disconnect: "Disconnect myICOR? Your notes stay; this vault forgets its keys."
  },
  syncs: { name: "What syncs", lede: "What Connect brings into this vault." },
  dashboard: {
    name: "Dashboard",
    sub: "Your ICOR Journey and Growth Assignments, in a tab.",
    info: "The dashboard reads your progress from app.myicor.com each time you open it. Nothing is copied into your notes."
  },
  search: { name: "Search myICOR", sub: "Lessons, resources and answers, from inside Obsidian." },
  reflections: {
    name: "Reflections",
    sub: "Your Growth Assignment answers, as notes you own.",
    info: "Each answer becomes a note in your Notes folder, under ICOR Journey Notes. A note you already have is never fetched again or changed, so your edits stay."
  },
  ai: {
    name: "Your AI here",
    sub: "Let the AI in this vault search myICOR lessons and resources too.",
    info: "Adds myICOR to the AI tools file of this vault (.mcp.json), so Claude Code here can search with your account. It signs in on its own the first time.",
    on: "The AI in this vault can search myICOR."
  },
  advanced: { sub: "Where keys are kept, the keys file and tokens by hand" },
  keys: { name: "Keys and where they live", adv: true },
  envFile: {
    name: "Keys file",
    sub: "The file in the vault that holds keys, when keys follow the vault.",
    info: "A file of key=value lines; a line starting with # is a comment. Empty means .icor-for-life/.env, a hidden folder Obsidian does not list, the same file ICOR Planner and ICOR Agents read.",
    adv: true
  },
  oldFile: { name: "Old keys file", adv: true },
  byHand: {
    title: "Paste tokens by hand",
    sub: "For a phone or tablet that cannot sign in itself",
    info: "Copy the two tokens from a computer that is connected, then paste them here. The first call checks the refresh token and renews both."
  }
};
function accountStatus(account, lastSyncAt, now) {
  const a = account && typeof account === "object" ? account : {};
  const who = a.name && a.email ? a.name + " (" + a.email + ")" : a.name || a.email || "";
  const parts = [who ? "Connected as " + who : "Connected to myICOR"];
  if (a.membership) parts.push(a.membership);
  const ago = agoText(lastSyncAt, now);
  if (ago) parts.push("synced " + ago);
  return parts.join(" · ");
}
function agoText(iso, now) {
  const t = iso ? new Date(iso).getTime() : NaN;
  if (!isFinite(t)) return "";
  const s = Math.max(0, Math.round(((now == null ? Date.now() : now) - t) / 1e3));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return m + " min ago";
  const h = Math.round(m / 60);
  if (h < 24) return h + " h ago";
  const d = Math.round(h / 24);
  if (d === 1) return "yesterday";
  if (d < 7) return d + " days ago";
  return shortDate(iso);
}
function accountFrom(...sources) {
  const out = { name: "", email: "", membership: "" };
  const str = (v) => typeof v === "string" && v.trim() && v.length <= 120 ? v.trim() : "";
  const look = (o, depth) => {
    if (!o || typeof o !== "object" || depth > 2) return;
    if (!out.name) {
      const full = str(o.full_name) || str(o.display_name) || str(o.name);
      const parts = [str(o.first_name), str(o.last_name)].filter(Boolean).join(" ");
      out.name = full || parts;
    }
    if (!out.email) {
      const e = str(o.email);
      if (/^[^\s@]+@[^\s@]+$/.test(e)) out.email = e;
    }
    if (!out.membership) {
      const m = o.membership;
      out.membership = str(m) || (m && typeof m === "object" ? str(m.name) || str(m.title) || str(m.tier) : "") || str(o.membership_name) || str(o.membership_tier) || str(o.tier) || str(o.plan);
    }
    for (const k of ["user", "member", "profile", "account", "me"]) look(o[k], depth + 1);
  };
  for (const s of sources) look(s, 0);
  return out.name || out.email || out.membership ? out : null;
}
var MyicorConnectSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  /* Obsidian before 1.13: the page alone. */
  display() {
    this.containerEl.empty();
    return this.drawPage(this.containerEl);
  }
  /* Obsidian 1.13 and newer: the page, and every setting beside it for the settings search (ICOR kit 1.1.4). */
  getSettingDefinitions() {
    return IcorKit.searchableSettings(this, { name: CONNECT_COPY.head.title, draw: (el) => this.drawPage(el), rows: this.searchRows() });
  }
  /* The page again, in place: only the kit's page goes (on Obsidian 1.13+ its own rows for the search stay), never
     display(). */
  redraw() {
    const el = this.containerEl;
    for (const c of Array.from(el.children)) if (c.classList.contains("ik-set")) c.remove();
    return this.drawPage(el);
  }
  /* The page, into the tab (never emptying it). It draws in order; the parts that read the keys fill their place when
     the read is done. */
  drawPage(containerEl) {
    const page = IcorKit.settingsPage(containerEl, this.plugin.manifest.id);
    this.drawn = this.render(page).catch((e) => {
      console.error("ICOR Connect: the settings could not be drawn", e);
    });
    return this.drawn;
  }
  /* Every row the page shows, as Obsidian's settings search lists it: the same name and subline. None has a control
     of Obsidian's own (the account is a block, the keys and tokens act through the page), so each is listed by name.
     A subline the page reads from the keys is the one the page showed last; before that it is left out. */
  searchRows() {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    const seen = this.seen || {};
    const ks = seen.ks || { where: plugin.secretsBackendChoice(), envFile: plugin.envFilePath() };
    const backend = seen.backend || plugin.secretsBackend();
    const rows = [
      { name: C.dashboard.name, sub: C.dashboard.sub, aliases: ["myICOR", "ICOR Journey", "Growth Assignments"] },
      { name: C.search.name, sub: C.search.sub, aliases: ["lessons", "resources"] },
      { name: C.reflections.name, sub: reflectionsSub(plugin.data.reflectionSync, this.reflectionsPlace()) || C.reflections.sub, aliases: ["Growth Assignments", "sync"] },
      { name: C.ai.name, sub: seen.wired ? C.ai.on : C.ai.sub, aliases: ["Claude", "AI"] },
      { name: "Keys", sub: IcorKit.keyStoreText(ks), aliases: ["Where keys are kept"] },
      { name: C.envFile.name, sub: C.envFile.sub, aliases: ["keys file path"] }
    ];
    if (seen.oldFile) rows.push({ name: C.oldFile.name, sub: seen.oldFile });
    for (const field of SECRET_FIELD_NAMES) {
      const row = { name: SECRET_FIELDS[field].label, aliases: ["token", "by hand", "phone"] };
      if (seen.where) row.sub = tokenStatus(seen.where[field], backend);
      rows.push(row);
    }
    return rows;
  }
  async render(page) {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    IcorKit.header(page, {
      title: C.head.title,
      lede: C.head.lede,
      icon: "gauge",
      place: "var(--ik-place-input, var(--color-blue))",
      version: plugin.manifest.version,
      links: C.links
    });
    const start = IcorKit.group(page, { name: C.start.name });
    start.el.classList.add("micor-set-start");
    start.body.remove();
    this.account = this.accountBlock(start.el);
    const syncs = IcorKit.group(page, { name: C.syncs.name, lede: C.syncs.lede });
    this.syncRows(syncs.body);
    const adv = IcorKit.advanced(page, { pluginId: plugin.manifest.id, sub: C.advanced.sub });
    await this.advancedRows(adv.body);
  }
  /* ---------------------------------------------------------- the account */
  accountView() {
    const plugin = this.plugin;
    const A = CONNECT_COPY.account;
    if (plugin.authInFlight) return { state: "checking", status: A.checking, action: { label: A.connect, run: () => {
    } } };
    if (plugin.isConnected()) {
      const sync = plugin.data.reflectionSync;
      return { state: "on", status: accountStatus(plugin.data.account, sync && sync.lastSyncAt), action: { label: A.sync, run: () => this.syncNow() } };
    }
    if (plugin.data.signInExpired) return { state: "error", status: A.expired, action: { label: A.again, run: () => this.connectNow() } };
    return { state: "off", status: import_obsidian2.Platform.isDesktopApp === false ? A.offPhone : A.off, action: { label: A.connect, run: () => this.connectNow() } };
  }
  accountBlock(host) {
    const A = CONNECT_COPY.account;
    const view = this.accountView();
    const block = IcorKit.connectBlock(host, {
      service: "myicor",
      name: A.name,
      logo: "infinity",
      state: view.state,
      status: view.status,
      action: view.action,
      foot: { disconnect: { ask: A.disconnect, run: () => this.disconnectNow() }, manage: A.manage }
    });
    const card = block.el.querySelector(".ik-set-group__body") || block.el;
    const doc = IcorKit.docOf(card);
    const none = doc.createElement("div");
    none.className = "micor-set-noaccount";
    const ask = doc.createElement("span");
    ask.textContent = A.noAccount + " ";
    none.appendChild(ask);
    IcorKit.link(none, A.site);
    card.insertBefore(none, block.body);
    const show = (state) => {
      none.hidden = state !== "off";
    };
    show(view.state);
    const set = (v) => {
      block.setState(v);
      show(v.state);
    };
    if (view.state === "on" && (!this.plugin.data.account || !this.plugin.accountTried)) {
      void this.plugin.loadAccount().then((a) => {
        if (a) set(this.accountView());
      });
    }
    return { block, set, redraw: () => set(this.accountView()) };
  }
  async connectNow() {
    const A = CONNECT_COPY.account;
    const done = this.plugin.connect();
    this.account.redraw();
    try {
      await done;
      await this.plugin.loadAccount();
      this.redraw();
    } catch (e) {
      this.account.set({ state: "error", status: plainError(e), action: { label: A.again, run: () => this.connectNow() } });
    }
  }
  async syncNow() {
    const block = this.account.block;
    block.button.disabled = true;
    try {
      const r = await this.plugin.syncReflections();
      new import_obsidian2.Notice("myICOR: " + r.lastCreated + " new reflection" + (r.lastCreated === 1 ? "" : "s") + " synced.");
      this.redraw();
    } catch (e) {
      block.button.disabled = false;
      this.account.set({ state: "error", status: "The sync did not finish: " + plainError(e), action: { label: "Try again", run: () => this.syncNow() } });
    }
  }
  async disconnectNow() {
    await this.plugin.disconnect();
    this.redraw();
  }
  /* --------------------------------------------------------- what syncs */
  syncRows(body) {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    const on = plugin.isConnected();
    const ghost = (s, label, run) => {
      s.addButton((b) => {
        b.setButtonText(label);
        b.buttonEl.classList.add("ik-btn", "ik-btn--ghost", "ik-btn--sm");
        b.onClick(() => {
          void run();
        });
      });
    };
    const dash = IcorKit.setRow(body, C.dashboard);
    if (on) ghost(dash, "Open dashboard", () => plugin.activateDashboard());
    const search = IcorKit.setRow(body, C.search);
    if (on) ghost(search, "Search", () => plugin.activateDashboard("search"));
    IcorKit.setRow(body, { ...C.reflections, sub: reflectionsSub(plugin.data.reflectionSync, this.reflectionsPlace()) || C.reflections.sub });
    const ai = IcorKit.setRow(body, C.ai);
    void plugin.isClaudeWired().then((wired) => {
      this.seen = Object.assign(this.seen || {}, { wired: !!wired });
      if (wired) {
        ai.descEl.textContent = C.ai.on;
        return;
      }
      ghost(ai, "Add myICOR", async () => {
        if (await plugin.wireClaude()) this.redraw();
      });
    }, () => {
    });
  }
  reflectionsPlace() {
    try {
      return this.plugin.reflectionsDir();
    } catch {
      return "";
    }
  }
  /* ----------------------------------------------------------- advanced */
  async advancedRows(advBody) {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    const backend = plugin.secretsBackend();
    const other = backend === "secret-storage" ? "env-file" : "secret-storage";
    const keysGroup = IcorKit.group(advBody, { name: C.keys.name });
    const ks = await IcorKit.readKeyStore(this.app, { where: plugin.secretsBackendChoice(), envFile: plugin.envFilePath() });
    this.seen = Object.assign(this.seen || {}, { ks, backend, oldFile: "" });
    IcorKit.keysRow(keysGroup.body, {
      app: this.app,
      current: ks,
      onChange: async (next) => {
        await plugin.adoptKeyStore(next);
        this.redraw();
      }
    });
    const env = IcorKit.setRow(keysGroup.body, C.envFile);
    env.addText((t) => {
      t.setPlaceholder(DEFAULT_ENV_FILE_PATH).setValue(plugin.data.envFilePath === DEFAULT_ENV_FILE_PATH ? "" : plugin.data.envFilePath || "");
      t.inputEl.setAttribute("aria-label", "Keys file path");
      t.inputEl.addEventListener("change", async () => {
        const typed = String(t.inputEl.value == null ? "" : t.inputEl.value).trim();
        const next = typed ? normalizeEnvFilePath(typed) : { ok: true, path: DEFAULT_ENV_FILE_PATH, error: "" };
        if (!next.ok) {
          new import_obsidian2.Notice("myICOR: " + next.error, 8e3);
          t.setValue(plugin.data.envFilePath === DEFAULT_ENV_FILE_PATH ? "" : plugin.data.envFilePath);
          return;
        }
        if (next.path === plugin.data.envFilePath) return;
        plugin.data.envFilePath = next.path;
        await plugin.saveSettings();
        if (backend === "env-file") {
          await plugin.ensureGitignore();
          await plugin.loadTokens();
          plugin.refreshExplorerDot();
        }
        try {
          await IcorKit.writeKeyStore(this.app, { where: plugin.secretsBackend(), envFile: next.path });
        } catch (e) {
        }
        this.redraw();
      });
    });
    if (backend === "env-file") {
      const store = plugin.secretsBackendFor("env-file");
      let at = null;
      try {
        at = await store.locate();
      } catch {
        at = null;
      }
      if (at && at.legacyExists) {
        const sub = at.onLegacy ? "Your keys are still in the old place. Copy them to the new one." : "A copy of your keys is still in the old place.";
        this.seen.oldFile = sub;
        const row = IcorKit.setRow(keysGroup.body, {
          name: C.oldFile.name,
          sub,
          info: at.onLegacy ? "Your keys are still in " + store.fallback + ", a folder this vault no longer needs. Copy the file to " + store.path + ". The old file stays until you remove it." : store.path + " is in use. The old copy is still at " + store.fallback + ". Put it in the trash once no other tool reads it."
        });
        row.addButton((b) => {
          b.setButtonText(at.onLegacy ? "Copy to the new place" : "Move old file to trash");
          b.buttonEl.classList.add("ik-btn", "ik-btn--ghost", "ik-btn--sm");
          b.onClick(async () => {
            if (at.onLegacy) await plugin.moveEnvFileFromLegacy();
            else await plugin.trashLegacyEnvFile();
            this.redraw();
          });
        });
      }
    }
    const hand = IcorKit.advanced(advBody, { pluginId: plugin.manifest.id + ":by-hand", title: C.byHand.title, sub: C.byHand.sub });
    hand.el.classList.add("micor-set-byhand");
    const tokens = IcorKit.group(hand.body, { name: "Tokens", info: C.byHand.info });
    const where = await plugin.secretLocations();
    this.seen.where = where;
    for (const field of SECRET_FIELD_NAMES) {
      const spec = SECRET_FIELDS[field];
      const row = IcorKit.setRow(tokens.body, {
        name: spec.label,
        sub: tokenStatus(where[field], backend),
        info: "Kept as " + spec.env + " in the keys file, or as " + spec.id + " in the keychain.",
        cls: "micor-set-token"
      });
      row.settingEl.setAttribute("data-field", field);
      IcorKit.secretField(row, {
        saved: !!where[field][backend],
        label: spec.label,
        placeholder: "Paste to set by hand",
        onSave: async (v) => {
          try {
            await plugin.setSecretByHand(field, v);
            new import_obsidian2.Notice("myICOR: " + spec.label.toLowerCase() + " saved to " + BACKEND_LABELS[backend] + ".");
          } catch (e) {
            new import_obsidian2.Notice("myICOR: could not save the " + spec.label.toLowerCase() + " to " + BACKEND_LABELS[backend] + ". Check the keys file path, or Obsidian's keychain.", 12e3);
          }
          this.redraw();
        }
      });
      if (where[field][other]) {
        row.addButton((b) => {
          b.setButtonText("Move to " + BACKEND_LABELS[backend]);
          b.buttonEl.classList.add("ik-btn", "ik-btn--ghost", "ik-btn--sm");
          b.onClick(async () => {
            try {
              await plugin.moveSecret(field, backend);
              new import_obsidian2.Notice("myICOR: " + spec.label.toLowerCase() + " moved to " + BACKEND_LABELS[backend] + ".");
            } catch (e) {
              new import_obsidian2.Notice("myICOR: could not move the " + spec.label.toLowerCase() + " to " + BACKEND_LABELS[backend] + ". Nothing was removed.", 12e3);
            }
            this.redraw();
          });
        });
      }
    }
  }
};
function reflectionsSub(sync, place, now) {
  if (!sync || !sync.lastSyncAt) return "";
  const n = Number(sync.totalLocal) || 0;
  const folder = String(place || "").split("/").filter(Boolean).pop() || REFLECTIONS_SUBDIR;
  const ago = agoText(sync.lastSyncAt, now);
  return n + (n === 1 ? " note" : " notes") + " in " + folder + (ago ? " · synced " + ago : "");
}
function tokenStatus(where, backend) {
  const w = where || {};
  if (w[backend]) return "Saved in " + BACKEND_LABELS[backend];
  const other = backend === "secret-storage" ? "env-file" : "secret-storage";
  if (w[other]) return "In " + BACKEND_LABELS[other] + ", not in " + BACKEND_LABELS[backend];
  if (w["data-json"]) return "In data.json, moved on the next load";
  return "Not set";
}
function plainError(e) {
  const m = String(e && e.message || e || "").trim();
  if (!m) return "Something went wrong. Try again.";
  const s = m.charAt(0).toUpperCase() + m.slice(1);
  return /[.!?]$/.test(s) ? s : s + ".";
}

// src/nav.js
function explorerDotState(connected, signInExpired) {
  if (connected) return "connected";
  return signInExpired ? "expired" : "off";
}
function navItemFor(o) {
  const open = (page) => () => o.open(page);
  if (o.checking || o.syncing) return { meta: "Syncing…", dot: o.state === "connected" ? "filled" : "ring", open: open() };
  if (o.state === "connected") {
    const ago = agoText(o.lastSyncAt);
    return {
      meta: ago ? "Synced " + ago : "Signed in",
      metaLabel: ago ? "myICOR, synced " + ago : "myICOR, signed in",
      dot: "filled",
      children: PAGES.map((p) => ({ id: p.key, label: p.key === "home" ? "myICOR Home" : p.key === "search" ? "Search lessons" : p.label, icon: p.icon, open: open(p.key) })),
      open: open()
    };
  }
  if (o.state === "expired") return { meta: "Sign in again", metaLabel: "myICOR: the sign-in expired, sign in again", dot: "marker", open: open() };
  return { meta: "Connect", metaLabel: "myICOR: not connected", dot: "ring", open: open() };
}
var PAGES = [
  { key: "home", icon: "home", label: "Home" },
  { key: "search", icon: "search", label: "Search", eyebrow: "Search", title: "Lessons, resources and answers" },
  { key: "latest", icon: "library", label: "Library", eyebrow: "Library", title: "New in the library" },
  { key: "announcements", icon: "megaphone", label: "Announcements", eyebrow: "Announcements", title: "From the team" }
];
var PAGE_ALIASES = { overview: "home" };
var pageFor = (key) => PAGES.find((p) => p.key === (PAGE_ALIASES[key] || key)) || PAGES[0];

// src/ui-bits.js
function strokeEl(parent, cls) {
  const el = parent.createDiv({ cls });
  const svg = el.createSvg("svg", { attr: { viewBox: "0 0 170 9", "aria-hidden": "true" } });
  svg.createSvg("path", { attr: { d: "M2 6.5 C 40 2.5, 92 2, 128 4.5 C 146 5.8, 160 5.2, 168 4" } });
  return el;
}
function outerUnread(fm) {
  const c = fm && fm.consumed;
  return c === false || String(c).trim().toLowerCase() === "false";
}
function outerLinked(fm) {
  const m = fm || {};
  return ["projects", "key_elements", "topics"].some((k) => {
    const v = m[k];
    return Array.isArray(v) ? v.some((x) => String(x || "").trim()) : !!String(v || "").trim();
  });
}
function kickerDate(v) {
  try {
    return new Date(v).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
  } catch (e) {
    return "";
  }
}

// src/place-marks.js
var PLACE_MARK_SVG = {
  kickstart: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="162.0 522 499.2 126" width="998" height="252"><defs><clipPath id="xb"><rect x="0" y="548" width="2000" height="72"/></clipPath><linearGradient id="kick" gradientUnits="userSpaceOnUse" x1="370.60" y1="0.00" x2="457.90" y2="0.00"><stop offset="0.0000" stop-color="#7F8896"/><stop offset="0.0833" stop-color="#8A93A0"/><stop offset="0.1667" stop-color="#969EAB"/><stop offset="0.2500" stop-color="#A2A9B6"/><stop offset="0.3333" stop-color="#ADB5C0"/><stop offset="0.4167" stop-color="#B9C0CB"/><stop offset="0.5000" stop-color="#C4CAD3"/><stop offset="0.5833" stop-color="#CED4DC"/><stop offset="0.6667" stop-color="#D9DEE5"/><stop offset="0.7500" stop-color="#E4E8EE"/><stop offset="0.8333" stop-color="#EBF1F1"/><stop offset="0.9167" stop-color="#F6F8F6"/><stop offset="1.0000" stop-color="#FFFFFF"/></linearGradient></defs><rect x="170" y="524" width="10.6" height="96" fill="#F6F3EC"/><g clip-path="url(#xb)"><path d="M 179.6 598 L 217 528" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M 187 580 L 216 640" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/></g><rect x="225" y="548" width="10.6" height="72" fill="#F6F3EC"/><circle cx="230.3" cy="530.2" r="6.1" fill="#F6F3EC"/><path d="M 304.6 553.3 L 282.6 553.3 A 30.700000000000045 30.700000000000045 0 0 0 282.6 614.7 L 304.6 614.7" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><rect x="315.6" y="524" width="10.6" height="96" fill="#F6F3EC"/><g clip-path="url(#xb)"><path d="M 325.20000000000005 598 L 362.6 528" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M 332.6 580 L 361.6 640" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/></g><path d="M 373.90000000000003 614.7 L 391.25000000000006 614.7 A 15.350000000000023 15.350000000000023 0 0 0 391.25000000000006 584.0 A 15.350000000000023 15.350000000000023 0 0 1 391.25000000000006 553.3 L 455.9000000000001 553.3" fill="none" stroke="url(#kick)" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M 435.9000000000001 530 L 435.9000000000001 600.7 A 14 14 0 0 0 449.9000000000001 614.7 L 457.9000000000001 614.7" fill="none" stroke="url(#kick)" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><circle cx="504.90000000000015" cy="584.0" r="30.700000000000045" fill="none" stroke="#F6F3EC" stroke-width="10.6"/><path d="M 535.6000000000001 548.0 L 535.6000000000001 620.0" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M 397.519531 621.429688 L 388.105469 616.542969 L 412.351562 569.800781 C 412.746094 569.054688 413.128906 568.296875 413.523438 567.507812 C 417.199219 560.183594 423.347656 547.921875 439.824219 547.921875 L 439.824219 558.53125 C 430.605469 558.53125 427.039062 564.222656 423.003906 572.265625 C 422.574219 573.125 422.15625 573.953125 421.746094 574.726562 Z M 397.519531 621.429688 " transform="translate(163.9000000000002 0)" fill="#F6F3EC"/><path d="M 631.2000000000002 530 L 631.2000000000002 600.7 A 14 14 0 0 0 645.2000000000002 614.7 L 653.2000000000002 614.7" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M 614.9000000000002 553.3 L 651.2000000000002 553.3" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/></svg>',
  journey: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="165 522 500 126" width="1000" height="252"><g fill="#F6F3EC"><path d="M 170.574219 643.066406 L 170.574219 632.457031 C 180.296875 632.457031 184.050781 626.480469 188.285156 618.035156 C 188.734375 617.136719 189.167969 616.277344 189.59375 615.472656 L 224.601562 547.019531 L 234.042969 551.851562 L 199.003906 620.367188 C 198.578125 621.175781 198.179688 621.964844 197.765625 622.789062 C 193.960938 630.371094 187.597656 643.066406 170.574219 643.066406 "/><path d="M 201.558594 549.628906 C 201.558594 546.296875 204.257812 543.597656 207.585938 543.597656 C 210.917969 543.597656 213.617188 546.296875 213.617188 549.628906 C 213.617188 552.957031 210.917969 555.65625 207.585938 555.65625 C 204.257812 555.65625 201.558594 552.957031 201.558594 549.628906 "/><path d="M 592.632812 643.234375 L 592.632812 632.625 C 602.359375 632.625 606.109375 626.644531 610.347656 618.195312 C 610.796875 617.304688 611.226562 616.441406 611.652344 615.640625 L 647.109375 546.90625 L 656.535156 551.769531 L 621.054688 620.550781 C 620.636719 621.339844 620.242188 622.128906 619.828125 622.953125 C 616.023438 630.539062 609.660156 643.234375 592.632812 643.234375 "/><path d="M 397.519531 621.429688 L 388.105469 616.542969 L 412.351562 569.800781 C 412.746094 569.054688 413.128906 568.296875 413.523438 567.507812 C 417.199219 560.183594 423.347656 547.921875 439.824219 547.921875 L 439.824219 558.53125 C 430.605469 558.53125 427.039062 564.222656 423.003906 572.265625 C 422.574219 573.125 422.15625 573.953125 421.746094 574.726562 Z M 397.519531 621.429688 "/><path d="M 619.269531 605.757812 L 603.273438 574.925781 C 602.898438 574.210938 602.492188 573.40625 602.074219 572.570312 C 598.171875 564.792969 594.726562 559.289062 585.84375 559.289062 L 524.921875 559.289062 L 524.921875 548.683594 L 585.84375 548.683594 C 601.957031 548.683594 607.964844 560.660156 611.554688 567.8125 C 611.9375 568.578125 612.308594 569.316406 612.671875 570.003906 L 628.6875 600.875 Z M 619.269531 605.757812 "/><path d="M 583.753906 619.878906 L 545.488281 619.878906 C 533.773438 619.878906 524.238281 610.34375 524.238281 598.628906 C 524.238281 586.914062 533.773438 577.378906 545.488281 577.378906 L 583.753906 577.378906 L 583.753906 587.988281 L 545.488281 587.988281 C 539.621094 587.988281 534.847656 592.761719 534.847656 598.628906 C 534.847656 604.496094 539.621094 609.269531 545.488281 609.269531 L 583.753906 609.269531 Z M 583.753906 619.878906 "/><path d="M 515.851562 619.96875 L 505.246094 619.96875 L 505.246094 583.121094 C 505.246094 569.980469 494.550781 559.285156 481.410156 559.285156 C 468.265625 559.285156 457.570312 569.980469 457.570312 583.121094 L 457.570312 619.96875 L 446.964844 619.96875 L 446.964844 583.121094 C 446.964844 564.128906 462.414062 548.675781 481.410156 548.675781 C 500.402344 548.675781 515.851562 564.128906 515.851562 583.121094 Z M 515.851562 619.96875 "/></g><g transform="matrix(0.254583,0,0,0.254583,233.85057,537.96913)"><g fill="none" stroke-width="44" stroke-linecap="butt" stroke-linejoin="round"><path d="M239.7 140.6 L240.4 141.9 L241.0 143.3 L241.6 144.7 L242.2 146.1 L242.8 147.4 L243.3 148.8" stroke="#5072FD"/><path d="M242.2 146.1 L242.8 147.4 L243.3 148.8 L243.8 150.2 L244.4 151.7 L244.9 153.1 L245.3 154.5" stroke="#4C74FE"/><path d="M244.4 151.7 L244.9 153.1 L245.3 154.5 L245.8 155.9 L246.2 157.4 L246.6 158.8 L247.0 160.2" stroke="#4877FF"/><path d="M245.8 155.9 L246.2 157.4 L246.6 158.8 L247.0 160.2 L247.4 161.7 L247.8 163.2 L248.1 164.6" stroke="#4379FF"/><path d="M247.4 161.7 L247.8 163.2 L248.1 164.6 L248.5 166.1 L248.8 167.6 L249.1 169.0 L249.3 170.5" stroke="#3E7BFF"/><path d="M248.8 167.6 L249.1 169.0 L249.3 170.5 L249.6 172.0 L249.8 173.5 L250.0 175.0 L250.2 176.4" stroke="#397EFF"/><path d="M249.6 172.0 L249.8 173.5 L250.0 175.0 L250.2 176.4 L250.4 177.9 L250.5 179.4 L250.6 180.9" stroke="#3380FF"/><path d="M250.4 177.9 L250.5 179.4 L250.6 180.9 L250.7 182.4 L250.8 183.9 L250.9 185.4 L251.0 186.9" stroke="#2C82FF"/><path d="M250.8 183.9 L250.9 185.4 L251.0 186.9 L251.0 188.4 L251.0 189.9 L251.0 191.4 L251.0 192.9" stroke="#2384FF"/><path d="M251.0 188.4 L251.0 189.9 L251.0 191.4 L251.0 192.9 L250.9 194.4 L250.8 195.9 L250.8 197.4" stroke="#1787FF"/><path d="M250.9 194.4 L250.8 195.9 L250.8 197.4 L250.7 198.9 L250.5 200.4 L250.4 201.9 L250.2 203.4" stroke="#0289FF"/><path d="M250.5 200.4 L250.4 201.9 L250.2 203.4 L250.0 204.9 L249.8 206.4 L249.6 207.9 L249.3 209.3" stroke="#008BFF"/><path d="M250.0 204.9 L249.8 206.4 L249.6 207.9 L249.3 209.3 L249.1 210.8 L248.8 212.3 L248.5 213.8" stroke="#008DFF"/><path d="M249.1 210.8 L248.8 212.3 L248.5 213.8 L248.2 215.2 L247.8 216.7 L247.5 218.1 L247.1 219.6" stroke="#0090FF"/><path d="M247.8 216.7 L247.5 218.1 L247.1 219.6 L246.7 221.0 L246.3 222.5 L245.8 223.9 L245.4 225.3" stroke="#0092FF"/><path d="M246.7 221.0 L246.3 222.5 L245.8 223.9 L245.4 225.3 L244.9 226.8 L244.4 228.2 L243.9 229.6" stroke="#0094FF"/><path d="M244.9 226.8 L244.4 228.2 L243.9 229.6 L243.4 231.0 L242.8 232.4 L242.3 233.8 L241.7 235.2" stroke="#0096FF"/><path d="M242.8 232.4 L242.3 233.8 L241.7 235.2 L241.1 236.5 L240.4 237.9 L239.8 239.3 L239.1 240.6" stroke="#0098FF"/><path d="M241.1 236.5 L240.4 237.9 L239.8 239.3 L239.1 240.6 L238.5 242.0 L237.8 243.3 L237.1 244.6" stroke="#009BFF"/><path d="M238.5 242.0 L237.8 243.3 L237.1 244.6 L236.3 245.9 L235.6 247.2 L234.8 248.5 L234.1 249.8" stroke="#009DFF"/><path d="M235.6 247.2 L234.8 248.5 L234.1 249.8 L233.3 251.1 L232.4 252.3 L231.6 253.6 L230.8 254.8" stroke="#009FFF"/><path d="M233.3 251.1 L232.4 252.3 L231.6 253.6 L230.8 254.8 L229.9 256.1 L229.0 257.3 L228.1 258.5" stroke="#00A1FF"/><path d="M229.9 256.1 L229.0 257.3 L228.1 258.5 L227.2 259.7 L226.3 260.9 L225.4 262.0 L224.4 263.2" stroke="#00A3FF"/><path d="M226.3 260.9 L225.4 262.0 L224.4 263.2 L223.4 264.3 L222.5 265.5 L221.5 266.6 L220.4 267.7" stroke="#00A5FF"/><path d="M223.4 264.3 L222.5 265.5 L221.5 266.6 L220.4 267.7 L219.4 268.8 L218.4 269.9 L217.3 270.9" stroke="#00A7FF"/><path d="M219.4 268.8 L218.4 269.9 L217.3 270.9 L216.2 272.0 L215.1 273.0 L214.0 274.0 L212.9 275.0" stroke="#00A9FF"/><path d="M215.1 273.0 L214.0 274.0 L212.9 275.0 L211.8 276.0 L210.7 277.0 L209.5 278.0 L208.4 278.9" stroke="#00ABFF"/><path d="M211.8 276.0 L210.7 277.0 L209.5 278.0 L208.4 278.9 L207.2 279.8 L206.0 280.8 L204.8 281.7" stroke="#00ADFF"/><path d="M207.2 279.8 L206.0 280.8 L204.8 281.7 L203.6 282.5 L202.4 283.4 L201.1 284.3 L199.9 285.1" stroke="#00AFFE"/><path d="M202.4 283.4 L201.1 284.3 L199.9 285.1 L198.6 285.9 L197.3 286.7 L196.1 287.5 L194.8 288.3" stroke="#00B1FD"/><path d="M198.6 285.9 L197.3 286.7 L196.1 287.5 L194.8 288.3 L193.5 289.0 L192.2 289.8 L190.9 290.5" stroke="#00B3FC"/><path d="M193.5 289.0 L192.2 289.8 L190.9 290.5 L189.5 291.2 L188.2 291.9 L186.8 292.5 L185.5 293.2" stroke="#00B5FB"/><path d="M188.2 291.9 L186.8 292.5 L185.5 293.2 L184.1 293.8 L182.8 294.4 L181.4 295.0 L180.0 295.6" stroke="#00B7FA"/><path d="M184.1 293.8 L182.8 294.4 L181.4 295.0 L180.0 295.6 L178.6 296.1 L177.2 296.7 L175.8 297.2" stroke="#00B9F9"/><path d="M178.6 296.1 L177.2 296.7 L175.8 297.2 L174.4 297.7 L173.0 298.2 L171.5 298.6 L170.1 299.1" stroke="#00BBF7"/><path d="M173.0 298.2 L171.5 298.6 L170.1 299.1 L168.7 299.5 L167.2 299.9 L165.8 300.3 L164.3 300.7" stroke="#00BDF6"/><path d="M168.7 299.5 L167.2 299.9 L165.8 300.3 L164.3 300.7 L162.8 301.0 L161.4 301.4 L159.9 301.7" stroke="#00BEF5"/><path d="M162.8 301.0 L161.4 301.4 L159.9 301.7 L158.4 302.0 L157.0 302.2 L155.5 302.5 L154.0 302.7" stroke="#00C0F4"/><path d="M157.0 302.2 L155.5 302.5 L154.0 302.7 L152.5 302.9 L151.0 303.1 L149.5 303.3 L148.0 303.5" stroke="#00C2F2"/><path d="M152.5 302.9 L151.0 303.1 L149.5 303.3 L148.0 303.5 L146.5 303.6 L145.1 303.7 L143.6 303.8" stroke="#00C4F1"/><path d="M146.5 303.6 L145.1 303.7 L143.6 303.8 L142.1 303.9 L140.6 303.9 L139.1 304.0 L137.6 304.0" stroke="#00C6EF"/><path d="M140.6 303.9 L139.1 304.0 L137.6 304.0 L136.1 304.0 L134.6 304.0 L133.1 303.9 L131.6 303.9" stroke="#00C7EE"/><path d="M136.1 304.0 L134.6 304.0 L133.1 303.9 L131.6 303.9 L130.1 303.8 L128.6 303.7 L127.1 303.6" stroke="#00C9EC"/><path d="M130.1 303.8 L128.6 303.7 L127.1 303.6 L125.6 303.4 L124.1 303.3 L122.6 303.1 L121.1 302.9" stroke="#00CBEA"/><path d="M124.1 303.3 L122.6 303.1 L121.1 302.9 L119.6 302.7 L118.1 302.4 L116.7 302.2" stroke="#00CCE9"/><path d="M119.6 302.7 L118.1 302.4 L116.7 302.2 L115.2 301.9 L113.7 301.6 L112.2 301.3 L110.8 300.9" stroke="#00CEE7"/><path d="M113.7 301.6 L112.2 301.3 L110.8 300.9 L109.3 300.6 L107.9 300.2 L106.4 299.8 L105.0 299.4" stroke="#00CFE5"/><path d="M107.9 300.2 L106.4 299.8 L105.0 299.4 L103.5 299.0 L102.1 298.5 L100.7 298.1" stroke="#00D1E3"/><path d="M103.5 299.0 L102.1 298.5 L100.7 298.1 L99.3 297.6 L97.8 297.1 L96.4 296.5 L95.0 296.0" stroke="#00D2E1"/><path d="M97.8 297.1 L96.4 296.5 L95.0 296.0 L93.7 295.4 L92.3 294.9 L90.9 294.3 L89.5 293.6" stroke="#00D4E0"/><path d="M92.3 294.9 L90.9 294.3 L89.5 293.6 L88.2 293.0 L86.8 292.4 L85.5 291.7" stroke="#00D5DE"/><path d="M88.2 293.0 L86.8 292.4 L85.5 291.7 L84.1 291.0 L82.8 290.3 L81.5 289.6 L80.2 288.8" stroke="#00D7DC"/><path d="M82.8 290.3 L81.5 289.6 L80.2 288.8 L78.9 288.1 L77.6 287.3 L76.3 286.5 L75.1 285.7" stroke="#00D8DA"/><path d="M77.6 287.3 L76.3 286.5 L75.1 285.7 L73.8 284.9 L72.6 284.0 L71.3 283.2" stroke="#00DAD8"/><path d="M73.8 284.9 L72.6 284.0 L71.3 283.2 L70.1 282.3 L68.9 281.4 L67.7 280.5 L66.5 279.6" stroke="#00DBD6"/><path d="M68.9 281.4 L67.7 280.5 L66.5 279.6 L65.3 278.7 L64.2 277.7 L63.0 276.7 L61.9 275.8" stroke="#00DCD4"/><path d="M64.2 277.7 L63.0 276.7 L61.9 275.8 L60.8 274.8 L59.7 273.8 L58.6 272.7" stroke="#00DED1"/><path d="M60.8 274.8 L59.7 273.8 L58.6 272.7 L57.5 271.7 L56.4 270.6 L55.4 269.6 L54.3 268.5" stroke="#00DFCF"/><path d="M56.4 270.6 L55.4 269.6 L54.3 268.5 L53.3 267.4 L52.3 266.3 L51.3 265.2 L50.3 264.0" stroke="#00E0CD"/><path d="M52.3 266.3 L51.3 265.2 L50.3 264.0 L49.3 262.9 L48.4 261.7 L47.5 260.5" stroke="#00E1CB"/><path d="M49.3 262.9 L48.4 261.7 L47.5 260.5 L46.5 259.4 L45.6 258.2 L44.7 257.0 L43.9 255.7" stroke="#00E3C9"/><path d="M45.6 258.2 L44.7 257.0 L43.9 255.7 L43.0 254.5 L42.2 253.3 L41.3 252.0 L40.5 250.7" stroke="#00E4C7"/><path d="M42.2 253.3 L41.3 252.0 L40.5 250.7 L39.7 249.5 L39.0 248.2 L38.2 246.9" stroke="#00E5C4"/><path d="M39.7 249.5 L39.0 248.2 L38.2 246.9 L37.5 245.6 L36.7 244.3 L36.0 242.9 L35.4 241.6" stroke="#00E6C2"/><path d="M36.7 244.3 L36.0 242.9 L35.4 241.6 L34.7 240.3 L34.0 238.9 L33.4 237.6 L32.8 236.2" stroke="#00E7C0"/><path d="M34.0 238.9 L33.4 237.6 L32.8 236.2 L32.2 234.8 L31.6 233.4 L31.0 232.0" stroke="#00E8BD"/><path d="M32.2 234.8 L31.6 233.4 L31.0 232.0 L30.5 230.6 L30.0 229.2 L29.5 227.8 L29.0 226.4" stroke="#00E9BB"/><path d="M30.0 229.2 L29.5 227.8 L29.0 226.4 L28.5 225.0 L28.0 223.5 L27.6 222.1 L27.2 220.7" stroke="#00EAB9"/><path d="M28.0 223.5 L27.6 222.1 L27.2 220.7 L26.8 219.2 L26.4 217.8 L26.1 216.3" stroke="#00EBB6"/><path d="M26.8 219.2 L26.4 217.8 L26.1 216.3 L25.7 214.8 L25.4 213.4 L25.1 211.9 L24.8 210.4" stroke="#00ECB4"/><path d="M25.4 213.4 L25.1 211.9 L24.8 210.4 L24.6 208.9 L24.3 207.5 L24.1 206.0 L23.9 204.5" stroke="#00EDB2"/><path d="M24.3 207.5 L24.1 206.0 L23.9 204.5 L23.7 203.0 L23.6 201.5 L23.4 200.0" stroke="#00EEAF"/><path d="M23.7 203.0 L23.6 201.5 L23.4 200.0 L23.3 198.5 L23.2 197.0 L23.1 195.5 L23.1 194.0" stroke="#00EEAD"/><path d="M23.2 197.0 L23.1 195.5 L23.1 194.0 L23.0 192.5 L23.0 191.0 L23.0 189.5 L23.0 188.0" stroke="#00EFAA"/><path d="M23.0 191.0 L23.0 189.5 L23.0 188.0 L23.1 186.5 L23.1 185.0 L23.2 183.5" stroke="#00F0A8"/><path d="M23.1 186.5 L23.1 185.0 L23.2 183.5 L23.3 182.0 L23.4 180.5 L23.5 179.0 L23.7 177.5" stroke="#09F1A6"/><path d="M23.4 180.5 L23.5 179.0 L23.7 177.5 L23.9 176.1 L24.0 174.6 L24.3 173.1 L24.5 171.6" stroke="#25F1A3"/><path d="M23.9 176.1 L24.0 174.6 L24.3 173.1 L24.5 171.6 L24.7 170.1 L25.0 168.6 L25.3 167.2" stroke="#35F2A1"/><path d="M24.7 170.1 L25.0 168.6 L25.3 167.2 L25.6 165.7 L25.9 164.2 L26.3 162.8 L26.7 161.3" stroke="#41F39E"/><path d="M25.9 164.2 L26.3 162.8 L26.7 161.3 L27.1 159.9 L27.5 158.4 L27.9 157.0 L28.3 155.6" stroke="#4BF49C"/><path d="M27.1 159.9 L27.5 158.4 L27.9 157.0 L28.3 155.6 L28.8 154.1 L29.3 152.7 L29.8 151.3" stroke="#4DF49C"/><path d="M28.8 154.1 L29.3 152.7 L29.8 151.3 L30.3 149.9 L30.8 148.5 L31.4 147.1 L32.0 145.7" stroke="#2DF5A5"/><path d="M30.8 148.5 L31.4 147.1 L32.0 145.7 L32.6 144.3 L33.2 143.0 L33.8 141.6 L34.4 140.2" stroke="#00F5AE"/><path d="M32.6 144.3 L33.2 143.0 L33.8 141.6 L34.4 140.2 L35.1 138.9 L35.8 137.6 L36.5 136.2" stroke="#00F5B7"/><path d="M35.1 138.9 L35.8 137.6 L36.5 136.2 L37.2 134.9 L37.9 133.6 L38.7 132.3 L39.5 131.0" stroke="#00F5C0"/><path d="M37.9 133.6 L38.7 132.3 L39.5 131.0 L40.2 129.7 L41.0 128.5 L41.9 127.2 L42.7 126.0" stroke="#00F4C9"/><path d="M40.2 129.7 L41.0 128.5 L41.9 127.2 L42.7 126.0 L43.5 124.7 L44.4 123.5 L45.3 122.3" stroke="#00F3D2"/><path d="M43.5 124.7 L44.4 123.5 L45.3 122.3 L46.2 121.1 L47.1 119.9 L48.0 118.7 L49.0 117.5" stroke="#00F2DB"/><path d="M47.1 119.9 L48.0 118.7 L49.0 117.5 L49.9 116.4 L50.9 115.3 L51.9 114.1 L52.9 113.0" stroke="#00F1E4"/><path d="M49.9 116.4 L50.9 115.3 L51.9 114.1 L52.9 113.0 L53.9 111.9 L55.0 110.8 L56.0 109.8" stroke="#00F0ED"/><path d="M53.9 111.9 L55.0 110.8 L56.0 109.8 L57.1 108.7 L58.2 107.7 L59.3 106.6 L60.4 105.6" stroke="#00EEF5"/><path d="M58.2 107.7 L59.3 106.6 L60.4 105.6 L61.5 104.6 L62.6 103.6 L63.8 102.6 L64.9 101.7" stroke="#00ECFE"/><path d="M61.5 104.6 L62.6 103.6 L63.8 102.6 L64.9 101.7 L66.1 100.7 L67.3 99.8 L68.5 98.9" stroke="#00EAFF"/><path d="M66.1 100.7 L67.3 99.8 L68.5 98.9 L69.7 98.0 L70.9 97.1 L72.1 96.3 L73.3 95.4" stroke="#00E7FF"/><path d="M70.9 97.1 L72.1 96.3 L73.3 95.4 L74.6 94.6 L75.9 93.8 L77.1 93.0 L78.4 92.2" stroke="#00E4FF"/><path d="M74.6 94.6 L75.9 93.8 L77.1 93.0 L78.4 92.2 L79.7 91.4 L81.0 90.7 L82.3 90.0" stroke="#00E1FF"/><path d="M79.7 91.4 L81.0 90.7 L82.3 90.0 L83.6 89.3 L85.0 88.6 L86.3 87.9 L87.7 87.2" stroke="#00DEFF"/><path d="M85.0 88.6 L86.3 87.9 L87.7 87.2 L89.0 86.6 L90.4 86.0 L91.8 85.4 L93.1 84.8" stroke="#00DAFF"/><path d="M89.0 86.6 L90.4 86.0 L91.8 85.4 L93.1 84.8 L94.5 84.2 L95.9 83.7 L97.3 83.1" stroke="#00D7FF"/><path d="M94.5 84.2 L95.9 83.7 L97.3 83.1 L98.7 82.6 L100.2 82.1 L101.6 81.6 L103.0 81.2" stroke="#00D3FF"/><path d="M100.2 82.1 L101.6 81.6 L103.0 81.2 L104.4 80.7 L105.9 80.3 L107.3 79.9 L108.8 79.5" stroke="#00CFFF"/><path d="M104.4 80.7 L105.9 80.3 L107.3 79.9 L108.8 79.5 L110.2 79.2 L111.7 78.8 L113.2 78.5" stroke="#00CAFF"/><path d="M110.2 79.2 L111.7 78.8 L113.2 78.5 L114.6 78.2 L116.1 77.9 L117.6 77.7 L119.1 77.4" stroke="#00C6FF"/><path d="M116.1 77.9 L117.6 77.7 L119.1 77.4 L120.5 77.2 L122.0 77.0 L123.5 76.8 L125.0 76.6" stroke="#1EC1FF"/><path d="M120.5 77.2 L122.0 77.0 L123.5 76.8 L125.0 76.6 L126.5 76.5 L128.0 76.4 L129.5 76.2" stroke="#42BCFF"/><path d="M126.5 76.5 L128.0 76.4 L129.5 76.2 L131.0 76.2 L132.5 76.1 L134.0 76.0 L135.5 76.0" stroke="#58B7FF"/><path d="M132.5 76.1 L134.0 76.0 L135.5 76.0 L137.0 76.0 L138.5 76.0 L140.0 76.0 L141.5 76.0" stroke="#6AB2FF"/><path d="M137.0 76.0 L138.5 76.0 L140.0 76.0 L141.5 76.0 L143.0 76.0 L144.5 76.0 L146.0 76.0" stroke="#79ADFF"/><path d="M143.0 76.0 L144.5 76.0 L146.0 76.0 L147.5 76.0 L149.0 76.0 L150.5 76.0 L152.0 76.0" stroke="#86A8FF"/><path d="M149.0 76.0 L150.5 76.0 L152.0 76.0 L153.5 76.0 L155.0 76.0 L156.5 76.0 L158.0 76.0" stroke="#93A3FF"/><path d="M153.5 76.0 L155.0 76.0 L156.5 76.0 L158.0 76.0 L159.5 76.0 L161.0 76.0 L162.5 76.0" stroke="#9E9EFF"/><path d="M159.5 76.0 L161.0 76.0 L162.5 76.0 L164.0 76.0 L165.5 76.0 L167.0 76.0 L168.5 76.0" stroke="#A999FF"/><path d="M165.5 76.0 L167.0 76.0 L168.5 76.0 L170.0 76.0 L171.5 76.0 L173.0 76.0 L174.5 76.0" stroke="#B394FF"/><path d="M170.0 76.0 L171.5 76.0 L173.0 76.0 L174.5 76.0 L176.0 76.0 L177.5 76.0 L179.0 76.0" stroke="#BD8FFF"/><path d="M176.0 76.0 L177.5 76.0 L179.0 76.0 L180.5 76.0 L182.0 76.0 L183.5 76.0 L185.0 76.0" stroke="#C689FF"/><path d="M182.0 76.0 L183.5 76.0 L185.0 76.0 L186.5 76.0 L188.0 76.0 L189.5 76.0 L191.0 76.0" stroke="#CE84FF"/><path d="M186.5 76.0 L188.0 76.0 L189.5 76.0 L191.0 76.0 L192.5 76.0 L194.0 76.0 L195.5 76.0" stroke="#D77FFF"/><path d="M192.5 76.0 L194.0 76.0 L195.5 76.0 L197.0 76.0 L198.5 76.0 L200.0 76.0 L201.5 76.0" stroke="#DE7AFF"/><path d="M198.5 76.0 L200.0 76.0 L201.5 76.0 L203.0 76.0 L204.5 76.0 L206.0 76.0 L207.5 76.0" stroke="#E675FF"/><path d="M203.0 76.0 L204.5 76.0 L206.0 76.0 L207.5 76.0 L209.0 76.0 L210.5 76.0 L212.0 76.0" stroke="#ED70FF"/><path d="M209.0 76.0 L210.5 76.0 L212.0 76.0 L213.5 76.0 L215.0 76.0 L216.5 76.0 L218.0 76.0" stroke="#F36BFF"/><path d="M215.0 76.0 L216.5 76.0 L218.0 76.0 L219.5 76.0 L221.0 76.0 L222.5 76.0 L224.0 76.0" stroke="#FA66FF"/><path d="M219.5 76.0 L221.0 76.0 L222.5 76.0 L224.0 76.0 L225.5 76.0 L227.0 76.0 L228.5 76.0" stroke="#FD63FE"/><path d="M225.5 76.0 L227.0 76.0 L228.5 76.0 L230.0 76.0 L231.5 76.0 L233.0 76.0 L234.5 76.0" stroke="#FE63FC"/><path d="M231.5 76.0 L233.0 76.0 L234.5 76.0 L236.0 76.0 L237.5 76.0 L239.0 76.0 L240.5 76.0" stroke="#FF63FA"/><path d="M236.0 76.0 L237.5 76.0 L239.0 76.0 L240.5 76.0 L242.0 76.0 L243.5 76.0 L245.0 76.0" stroke="#FF63F9"/><path d="M242.0 76.0 L243.5 76.0 L245.0 76.0 L246.5 76.0 L248.0 76.0 L249.5 76.0 L251.0 76.0" stroke="#FF62F7"/><path d="M248.0 76.0 L249.5 76.0 L251.0 76.0 L252.5 76.0 L254.0 76.0 L255.5 76.0 L257.0 76.0" stroke="#FF62F5"/><path d="M252.5 76.0 L254.0 76.0 L255.5 76.0 L257.0 76.0 L258.5 76.0 L260.0 76.0 L261.5 76.0" stroke="#FF62F3"/><path d="M258.5 76.0 L260.0 76.0 L261.5 76.0 L263.0 76.0 L264.5 76.0 L266.0 76.0 L267.5 76.0" stroke="#FF62F1"/><path d="M264.5 76.0 L266.0 76.0 L267.5 76.0 L269.0 76.0 L270.5 76.0 L272.0 76.0" stroke="#FF62EF"/><path d="M269.0 76.0 L270.5 76.0 L272.0 76.0 L273.5 76.0 L275.0 76.0 L276.5 76.0 L278.0 76.0" stroke="#FF62ED"/><path d="M275.0 76.0 L276.5 76.0 L278.0 76.0 L279.5 76.0 L281.0 76.0 L282.5 76.0 L284.0 76.0" stroke="#FF62EC"/><path d="M281.0 76.0 L282.5 76.0 L284.0 76.0 L285.5 76.0 L287.0 76.0 L288.5 76.0" stroke="#FF62EA"/><path d="M285.5 76.0 L287.0 76.0 L288.5 76.0 L290.0 76.0 L291.5 76.0 L293.0 76.0 L294.5 76.0" stroke="#FF62E8"/><path d="M291.5 76.0 L293.0 76.0 L294.5 76.0 L296.0 76.0 L297.5 76.0 L299.0 76.0 L300.5 76.0" stroke="#FF62E6"/><path d="M297.5 76.0 L299.0 76.0 L300.5 76.0 L302.0 76.0 L303.5 76.0 L305.0 76.0" stroke="#FF62E4"/><path d="M302.0 76.0 L303.5 76.0 L305.0 76.0 L306.5 76.0 L308.0 76.0 L309.5 76.0 L311.0 76.0" stroke="#FF62E2"/><path d="M308.0 76.0 L309.5 76.0 L311.0 76.0 L312.5 76.0 L314.0 76.0 L315.5 76.0 L317.0 76.0" stroke="#FF62E0"/><path d="M314.0 76.0 L315.5 76.0 L317.0 76.0 L318.5 76.0 L320.0 76.0 L321.5 76.0" stroke="#FF62DE"/><path d="M318.5 76.0 L320.0 76.0 L321.5 76.0 L323.0 76.0 L324.5 76.0 L326.0 76.0 L327.5 76.0" stroke="#FF62DD"/><path d="M324.5 76.0 L326.0 76.0 L327.5 76.0 L329.0 76.0 L330.5 76.0 L332.0 76.0 L333.5 76.0" stroke="#FF62DB"/><path d="M330.5 76.0 L332.0 76.0 L333.5 76.0 L335.0 76.0 L336.5 76.0 L338.0 76.0" stroke="#FF62D9"/><path d="M335.0 76.0 L336.5 76.0 L338.0 76.0 L339.5 76.0 L341.0 76.0 L342.5 76.0 L344.0 76.0" stroke="#FF62D7"/><path d="M341.0 76.0 L342.5 76.0 L344.0 76.0 L344.0 77.5 L344.0 79.0 L344.0 80.5 L344.0 82.0" stroke="#FF62D5"/><path d="M344.0 79.0 L344.0 80.5 L344.0 82.0 L344.0 83.5 L344.0 85.0 L344.0 86.5" stroke="#FF63D3"/><path d="M344.0 83.5 L344.0 85.0 L344.0 86.5 L344.0 88.0 L344.0 89.5 L344.0 91.0 L344.0 92.5" stroke="#FF63D1"/><path d="M344.0 89.5 L344.0 91.0 L344.0 92.5 L344.0 94.0 L344.0 95.5 L344.0 97.0 L344.0 98.5" stroke="#FF63CF"/><path d="M344.0 95.5 L344.0 97.0 L344.0 98.5 L344.0 100.0 L344.0 101.5 L344.0 103.0" stroke="#FF63CE"/><path d="M344.0 100.0 L344.0 101.5 L344.0 103.0 L344.0 104.5 L344.0 106.0 L344.0 107.5 L344.0 109.0" stroke="#FF63CC"/><path d="M344.0 106.0 L344.0 107.5 L344.0 109.0 L344.0 110.5 L344.0 112.0 L344.0 113.5 L344.0 115.0" stroke="#FF63CA"/><path d="M344.0 112.0 L344.0 113.5 L344.0 115.0 L344.0 116.5 L344.0 118.0 L344.0 119.5" stroke="#FF63C8"/><path d="M344.0 116.5 L344.0 118.0 L344.0 119.5 L344.0 121.0 L344.0 122.5 L344.0 124.0 L344.0 125.5" stroke="#FF64C6"/><path d="M344.0 122.5 L344.0 124.0 L344.0 125.5 L344.0 127.0 L344.0 128.5 L344.0 130.0 L344.0 131.5" stroke="#FF64C4"/><path d="M344.0 128.5 L344.0 130.0 L344.0 131.5 L344.0 133.0 L344.0 134.5 L344.0 136.0" stroke="#FF64C2"/><path d="M344.0 133.0 L344.0 134.5 L344.0 136.0 L344.0 137.5 L344.0 139.0 L344.0 140.5 L344.0 142.0" stroke="#FF64C1"/><path d="M344.0 139.0 L344.0 140.5 L344.0 142.0 L344.0 143.5 L344.0 145.0 L344.0 146.5 L344.0 148.0" stroke="#FF64BF"/><path d="M344.0 145.0 L344.0 146.5 L344.0 148.0 L344.0 149.5 L344.0 151.0 L344.0 152.5" stroke="#FF65BD"/><path d="M344.0 149.5 L344.0 151.0 L344.0 152.5 L344.0 154.0 L344.0 155.5 L344.0 157.0 L344.0 158.5" stroke="#FF65BB"/><path d="M344.0 155.5 L344.0 157.0 L344.0 158.5 L344.0 160.0 L344.0 161.5 L344.0 163.0 L344.0 164.5" stroke="#FF65B9"/><path d="M344.0 161.5 L344.0 163.0 L344.0 164.5 L344.0 166.0 L344.0 167.5 L344.0 169.0" stroke="#FF66B7"/><path d="M344.0 166.0 L344.0 167.5 L344.0 169.0 L344.0 170.5 L344.0 172.0 L344.0 173.5 L344.0 175.0" stroke="#FF66B6"/><path d="M344.0 172.0 L344.0 173.5 L344.0 175.0 L344.0 176.5 L344.0 178.0 L344.0 179.5 L344.0 181.0" stroke="#FF66B4"/><path d="M344.0 178.0 L344.0 179.5 L344.0 181.0 L344.0 182.5 L344.0 184.0 L344.0 185.5" stroke="#FF66B2"/><path d="M344.0 182.5 L344.0 184.0 L344.0 185.5 L344.0 187.0 L344.0 188.5 L344.1 190.0 L344.2 191.5" stroke="#FF67B0"/><path d="M344.0 188.5 L344.1 190.0 L344.2 191.5 L344.2 193.0 L344.4 194.5 L344.5 196.0 L344.6 197.5" stroke="#FF67AE"/><path d="M344.4 194.5 L344.5 196.0 L344.6 197.5 L344.8 199.0 L345.0 200.5 L345.2 202.0" stroke="#FF68AC"/><path d="M344.8 199.0 L345.0 200.5 L345.2 202.0 L345.4 203.5 L345.7 205.0 L345.9 206.5 L346.2 207.9" stroke="#FF68AB"/><path d="M345.7 205.0 L345.9 206.5 L346.2 207.9 L346.5 209.4 L346.8 210.9 L347.2 212.3 L347.6 213.8" stroke="#FF68A9"/><path d="M346.5 209.4 L346.8 210.9 L347.2 212.3 L347.6 213.8 L347.9 215.3 L348.3 216.7 L348.8 218.2" stroke="#FF69A7"/><path d="M347.9 215.3 L348.3 216.7 L348.8 218.2 L349.2 219.6 L349.7 221.0 L350.1 222.5 L350.6 223.9" stroke="#FF69A5"/><path d="M349.7 221.0 L350.1 222.5 L350.6 223.9 L351.1 225.3 L351.7 226.7 L352.2 228.1 L352.8 229.5" stroke="#FF69A4"/><path d="M351.1 225.3 L351.7 226.7 L352.2 228.1 L352.8 229.5 L353.4 230.9 L354.0 232.3 L354.6 233.6" stroke="#FF6AA2"/><path d="M353.4 230.9 L354.0 232.3 L354.6 233.6 L355.2 235.0 L355.9 236.3 L356.6 237.7 L357.3 239.0" stroke="#FF6AA0"/><path d="M355.9 236.3 L356.6 237.7 L357.3 239.0 L358.0 240.3 L358.7 241.7 L359.5 243.0 L360.2 244.3" stroke="#FF6B9E"/><path d="M358.0 240.3 L358.7 241.7 L359.5 243.0 L360.2 244.3 L361.0 245.6 L361.8 246.8 L362.6 248.1" stroke="#FF6B9D"/><path d="M361.0 245.6 L361.8 246.8 L362.6 248.1 L363.5 249.3 L364.3 250.6 L365.2 251.8 L366.0 253.0" stroke="#FF6C9B"/><path d="M364.3 250.6 L365.2 251.8 L366.0 253.0 L366.9 254.3 L367.9 255.5 L368.8 256.6 L369.7 257.8" stroke="#FF6C99"/><path d="M366.9 254.3 L367.9 255.5 L368.8 256.6 L369.7 257.8 L370.7 259.0 L371.7 260.1 L372.6 261.3" stroke="#FF6D97"/><path d="M370.7 259.0 L371.7 260.1 L372.6 261.3 L373.6 262.4 L374.7 263.5 L375.7 264.6 L376.7 265.7" stroke="#FF6D96"/><path d="M374.7 263.5 L375.7 264.6 L376.7 265.7 L377.8 266.7 L378.9 267.8 L380.0 268.8" stroke="#FF6E94"/><path d="M377.8 266.7 L378.9 267.8 L380.0 268.8 L381.1 269.8 L382.2 270.9 L383.3 271.9 L384.5 272.8" stroke="#FF6E92"/><path d="M382.2 270.9 L383.3 271.9 L384.5 272.8 L385.6 273.8 L386.8 274.8 L388.0 275.7 L389.1 276.6" stroke="#FF6F91"/><path d="M386.8 274.8 L388.0 275.7 L389.1 276.6 L390.3 277.5 L391.6 278.4 L392.8 279.3" stroke="#FF6F8F"/><path d="M390.3 277.5 L391.6 278.4 L392.8 279.3 L394.0 280.1 L395.3 281.0 L396.5 281.8 L397.8 282.6" stroke="#FF708D"/><path d="M395.3 281.0 L396.5 281.8 L397.8 282.6 L399.1 283.4 L400.4 284.2 L401.7 284.9 L403.0 285.6" stroke="#FF718B"/><path d="M400.4 284.2 L401.7 284.9 L403.0 285.6 L404.3 286.4 L405.6 287.1 L407.0 287.8" stroke="#FF718A"/><path d="M404.3 286.4 L405.6 287.1 L407.0 287.8 L408.3 288.4 L409.7 289.1 L411.1 289.7 L412.4 290.3" stroke="#FF7288"/><path d="M409.7 289.1 L411.1 289.7 L412.4 290.3 L413.8 290.9 L415.2 291.5 L416.6 292.1 L418.0 292.6" stroke="#FF7286"/><path d="M415.2 291.5 L416.6 292.1 L418.0 292.6 L419.4 293.1 L420.8 293.6 L422.3 294.1" stroke="#FF7385"/><path d="M419.4 293.1 L420.8 293.6 L422.3 294.1 L423.7 294.6 L425.1 295.0 L426.6 295.5 L428.0 295.9" stroke="#FF7483"/><path d="M425.1 295.0 L426.6 295.5 L428.0 295.9 L429.5 296.3 L430.9 296.6 L432.4 297.0 L433.9 297.3" stroke="#FF7482"/><path d="M429.5 296.3 L430.9 296.6 L432.4 297.0 L433.9 297.3 L435.3 297.6 L436.8 297.9 L438.3 298.2" stroke="#FF7580"/><path d="M435.3 297.6 L436.8 297.9 L438.3 298.2 L439.8 298.5 L441.3 298.7 L442.7 298.9 L444.2 299.1" stroke="#FF757E"/><path d="M441.3 298.7 L442.7 298.9 L444.2 299.1 L445.7 299.3 L447.2 299.4 L448.7 299.6 L450.2 299.7" stroke="#FF767D"/><path d="M445.7 299.3 L447.2 299.4 L448.7 299.6 L450.2 299.7 L451.7 299.8 L453.2 299.9 L454.7 299.9" stroke="#FF777B"/><path d="M451.7 299.8 L453.2 299.9 L454.7 299.9 L456.2 300.0 L457.7 300.0 L459.3 300.0 L460.8 300.0" stroke="#FF777A"/><path d="M457.7 300.0 L459.3 300.0 L460.8 300.0 L462.3 299.9 L463.8 299.9 L465.3 299.8 L466.8 299.7" stroke="#FF7878"/><path d="M462.3 299.9 L463.8 299.9 L465.3 299.8 L466.8 299.7 L468.3 299.6 L469.8 299.4 L471.3 299.3" stroke="#FF7976"/><path d="M468.3 299.6 L469.8 299.4 L471.3 299.3 L472.8 299.1 L474.3 298.9 L475.7 298.7 L477.2 298.5" stroke="#FF7975"/><path d="M474.3 298.9 L475.7 298.7 L477.2 298.5 L478.7 298.2 L480.2 297.9 L481.7 297.6 L483.1 297.3" stroke="#FF7A73"/><path d="M478.7 298.2 L480.2 297.9 L481.7 297.6 L483.1 297.3 L484.6 297.0 L486.1 296.6 L487.5 296.3" stroke="#FF7B72"/><path d="M484.6 297.0 L486.1 296.6 L487.5 296.3 L489.0 295.9 L490.4 295.5 L491.9 295.0 L493.3 294.6" stroke="#FF7C70"/><path d="M490.4 295.5 L491.9 295.0 L493.3 294.6 L494.7 294.1 L496.2 293.6 L497.6 293.1" stroke="#FF7C6F"/><path d="M494.7 294.1 L496.2 293.6 L497.6 293.1 L499.0 292.6 L500.4 292.1 L501.8 291.5 L503.2 290.9" stroke="#FF7D6D"/><path d="M500.4 292.1 L501.8 291.5 L503.2 290.9 L504.6 290.3 L505.9 289.7 L507.3 289.1 L508.7 288.4" stroke="#FF7E6C"/><path d="M505.9 289.7 L507.3 289.1 L508.7 288.4 L510.0 287.8 L511.4 287.1 L512.7 286.4" stroke="#FF7E6A"/><path d="M510.0 287.8 L511.4 287.1 L512.7 286.4 L514.0 285.6 L515.3 284.9 L516.6 284.2 L517.9 283.4" stroke="#FF7F69"/><path d="M515.3 284.9 L516.6 284.2 L517.9 283.4 L519.2 282.6 L520.5 281.8 L521.7 281.0 L523.0 280.1" stroke="#FF8067"/><path d="M520.5 281.8 L521.7 281.0 L523.0 280.1 L524.2 279.3 L525.4 278.4 L526.7 277.5" stroke="#FF8166"/><path d="M524.2 279.3 L525.4 278.4 L526.7 277.5 L527.9 276.6 L529.0 275.7 L530.2 274.8 L531.4 273.8" stroke="#FF8165"/><path d="M529.0 275.7 L530.2 274.8 L531.4 273.8 L532.5 272.8 L533.7 271.9 L534.8 270.9 L535.9 269.8" stroke="#FF8263"/><path d="M533.7 271.9 L534.8 270.9 L535.9 269.8 L537.0 268.8 L538.1 267.8 L539.2 266.7" stroke="#FF8362"/><path d="M537.0 268.8 L538.1 267.8 L539.2 266.7 L540.3 265.7 L541.3 264.6 L542.3 263.5 L543.4 262.4" stroke="#FF8460"/><path d="M541.3 264.6 L542.3 263.5 L543.4 262.4 L544.4 261.3 L545.3 260.1 L546.3 259.0 L547.3 257.8" stroke="#FF845F"/><path d="M544.4 261.3 L545.3 260.1 L546.3 259.0 L547.3 257.8 L548.2 256.6 L549.1 255.5 L550.1 254.3" stroke="#FF855E"/><path d="M548.2 256.6 L549.1 255.5 L550.1 254.3 L551.0 253.0 L551.8 251.8 L552.7 250.6 L553.5 249.3" stroke="#FF865C"/><path d="M551.8 251.8 L552.7 250.6 L553.5 249.3 L554.4 248.1 L555.2 246.8 L556.0 245.6 L556.8 244.3" stroke="#FF875B"/><path d="M554.4 248.1 L555.2 246.8 L556.0 245.6 L556.8 244.3 L557.5 243.0 L558.3 241.7 L559.0 240.3" stroke="#FF875A"/><path d="M557.5 243.0 L558.3 241.7 L559.0 240.3 L559.7 239.0 L560.4 237.7 L561.1 236.3 L561.8 235.0" stroke="#FF8859"/><path d="M560.4 237.7 L561.1 236.3 L561.8 235.0 L562.4 233.6 L563.0 232.3 L563.6 230.9 L564.2 229.5" stroke="#FF8957"/><path d="M562.4 233.6 L563.0 232.3 L563.6 230.9 L564.2 229.5 L564.8 228.1 L565.3 226.7 L565.9 225.3" stroke="#FF8A56"/><path d="M564.8 228.1 L565.3 226.7 L565.9 225.3 L566.4 223.9 L566.9 222.5 L567.3 221.0 L567.8 219.6" stroke="#FF8A55"/><path d="M566.9 222.5 L567.3 221.0 L567.8 219.6 L568.2 218.2 L568.7 216.7 L569.1 215.3 L569.4 213.8" stroke="#FF8B54"/><path d="M568.2 218.2 L568.7 216.7 L569.1 215.3 L569.4 213.8 L569.8 212.3 L570.2 210.9 L570.5 209.4" stroke="#FF8C52"/><path d="M569.8 212.3 L570.2 210.9 L570.5 209.4 L570.8 207.9 L571.1 206.5 L571.3 205.0 L571.6 203.5" stroke="#FF8D51"/><path d="M571.1 206.5 L571.3 205.0 L571.6 203.5 L571.8 202.0 L572.0 200.5 L572.2 199.0" stroke="#FF8E50"/><path d="M571.8 202.0 L572.0 200.5 L572.2 199.0 L572.4 197.5 L572.5 196.0 L572.6 194.5 L572.8 193.0" stroke="#FF8E4F"/><path d="M572.5 196.0 L572.6 194.5 L572.8 193.0 L572.8 191.5 L572.9 190.0 L573.0 188.5 L573.0 187.0" stroke="#FF8F4E"/><path d="M572.9 190.0 L573.0 188.5 L573.0 187.0 L573.0 185.5 L573.0 184.0 L573.0 182.5" stroke="#FF904D"/><path d="M573.0 185.5 L573.0 184.0 L573.0 182.5 L573.0 181.0 L573.0 179.5 L573.0 178.0 L573.0 176.4" stroke="#FF914C"/><path d="M573.0 179.5 L573.0 178.0 L573.0 176.4 L573.0 174.9 L573.0 173.4 L573.0 171.9 L573.0 170.4" stroke="#FF914B"/><path d="M573.0 173.4 L573.0 171.9 L573.0 170.4 L573.0 168.9 L573.0 167.4 L573.0 165.9" stroke="#FF924A"/><path d="M573.0 168.9 L573.0 167.4 L573.0 165.9 L573.0 164.4 L573.0 162.9 L573.0 161.4 L573.0 159.8" stroke="#FF9349"/><path d="M573.0 162.9 L573.0 161.4 L573.0 159.8 L573.0 158.3 L573.0 156.8 L573.0 155.3 L573.0 153.8" stroke="#FF9448"/><path d="M573.0 158.3 L573.0 156.8 L573.0 155.3 L573.0 153.8 L573.0 152.3 L573.0 150.8 L573.0 149.3" stroke="#FF9547"/><path d="M573.0 152.3 L573.0 150.8 L573.0 149.3 L573.0 147.8 L573.0 146.3 L573.0 144.8 L573.0 143.2" stroke="#FF9546"/><path d="M573.0 146.3 L573.0 144.8 L573.0 143.2 L573.0 141.7 L573.0 140.2 L573.0 138.7 L573.0 137.2" stroke="#FF9645"/><path d="M573.0 141.7 L573.0 140.2 L573.0 138.7 L573.0 137.2 L573.0 135.7 L573.0 134.2 L573.0 132.7" stroke="#FF9745"/><path d="M573.0 135.7 L573.0 134.2 L573.0 132.7 L573.0 131.2 L573.0 129.7 L573.0 128.2 L573.0 126.6" stroke="#FF9844"/><path d="M573.0 129.7 L573.0 128.2 L573.0 126.6 L573.0 125.1 L573.0 123.6 L573.0 122.1" stroke="#FF9843"/><path d="M573.0 125.1 L573.0 123.6 L573.0 122.1 L573.0 120.6 L573.0 119.1 L573.0 117.6 L573.0 116.1" stroke="#FF9943"/><path d="M573.0 119.1 L573.0 117.6 L573.0 116.1 L573.0 114.6 L573.0 113.1 L573.0 111.6 L573.0 110.0" stroke="#FF9A42"/><path d="M573.0 113.1 L573.0 111.6 L573.0 110.0 L573.0 108.5 L573.0 107.0 L573.0 105.5" stroke="#FF9B41"/><path d="M573.0 108.5 L573.0 107.0 L573.0 105.5 L573.0 104.0 L573.0 102.5 L573.0 101.0 L573.0 99.5" stroke="#FF9C41"/><path d="M573.0 102.5 L573.0 101.0 L573.0 99.5 L573.0 98.0 L573.0 96.5 L573.0 94.9 L573.0 93.4" stroke="#FF9C40"/><path d="M573.0 96.5 L573.0 94.9 L573.0 93.4 L573.0 91.9 L573.0 90.4 L573.0 88.9" stroke="#FF9D40"/><path d="M573.0 91.9 L573.0 90.4 L573.0 88.9 L573.0 87.4 L573.0 85.9 L573.0 84.4 L573.0 82.9" stroke="#FF9E3F"/><path d="M573.0 85.9 L573.0 84.4 L573.0 82.9 L573.0 81.4 L573.0 79.9 L573.0 78.3 L573.0 76.8" stroke="#FF9F3F"/><path d="M573.0 81.4 L573.0 79.9 L573.0 78.3 L573.0 76.8 L573.0 75.3 L573.0 73.8 L573.0 72.3" stroke="#FF9F3F"/><path d="M573.0 75.3 L573.0 73.8 L573.0 72.3 L573.0 70.8 L573.0 69.3 L573.0 67.8 L573.0 66.3" stroke="#FFA03E"/><path d="M573.0 69.3 L573.0 67.8 L573.0 66.3 L573.0 64.8 L573.0 63.3 L573.0 61.7 L573.0 60.2" stroke="#FFA13E"/><path d="M573.0 64.8 L573.0 63.3 L573.0 61.7 L573.0 60.2 L573.0 58.7 L573.0 57.2 L573.0 55.7" stroke="#FEA23E"/><path d="M573.0 58.7 L573.0 57.2 L573.0 55.7 L573.0 54.2 L573.0 52.7 L573.0 51.2 L573.0 49.7" stroke="#FEA23E"/><path d="M573.0 52.7 L573.0 51.2 L573.0 49.7 L573.0 48.2 L573.0 46.7 L573.0 45.1" stroke="#FDA33E"/><path d="M573.0 48.2 L573.0 46.7 L573.0 45.1 L573.0 43.6 L573.0 42.1 L573.0 40.6 L573.0 39.1" stroke="#FCA43E"/><path d="M573.0 42.1 L573.0 40.6 L573.0 39.1 L573.0 37.6 L573.0 36.1 L573.0 34.6 L573.0 33.1" stroke="#FBA43E"/><path d="M573.0 36.1 L573.0 34.6 L573.0 33.1 L573.0 31.6 L573.0 30.1 L573.0 28.5" stroke="#FAA53E"/><path d="M573.0 31.6 L573.0 30.1 L573.0 28.5 L573.0 27.0 L573.0 25.5 L573.0 24.0 L573.0 22.5" stroke="#F9A63E"/><path d="M573.0 25.5 L573.0 24.0 L573.0 22.5 L573.0 21.0" stroke="#F8A73E"/></g><circle cx="239.7" cy="140.6" r="22.0" fill="#5271FC"/><circle cx="573.0" cy="21.0" r="22.0" fill="#F8A73E"/><circle cx="344.0" cy="76.0" r="22.0" fill="#FF62D5"/></g></svg>',
  teams: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="158 522 352 126" width="704" height="252"><g fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"><path d="M 176.3 530 L 176.3 600.7 A 14 14 0 0 0 190.3 614.7 L 198.3 614.7" /><path d="M 165.3 553.3 L 196.3 553.3" /><path d="M 494.70000000000005 553.3 L 477.35 553.3 A 15.350000000000023 15.350000000000023 0 0 0 477.35 584.0 A 15.350000000000023 15.350000000000023 0 0 1 477.35 614.7 L 460 614.7" /></g><g fill="#F6F3EC"><path d="M 583.753906 619.878906 L 545.488281 619.878906 C 533.773438 619.878906 524.238281 610.34375 524.238281 598.628906 C 524.238281 586.914062 533.773438 577.378906 545.488281 577.378906 L 583.753906 577.378906 L 583.753906 587.988281 L 545.488281 587.988281 C 539.621094 587.988281 534.847656 592.761719 534.847656 598.628906 C 534.847656 604.496094 539.621094 609.269531 545.488281 609.269531 L 583.753906 609.269531 Z M 583.753906 619.878906 " transform="translate(-319 0)"/><rect x="206" y="548" width="58.299999999999955" height="10.6"/></g><g fill="none" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"><path d="M338.70 553.30 L338.70 554.32 L338.70 555.35 L338.70 556.37 L338.70 557.39" stroke="#5D6BFF"/><path d="M338.70 556.37 L338.70 557.39 L338.70 558.42 L338.70 559.44 L338.70 560.46" stroke="#5E6BFF"/><path d="M338.70 558.42 L338.70 559.44 L338.70 560.46 L338.70 561.49 L338.70 562.51" stroke="#5F6BFF"/><path d="M338.70 561.49 L338.70 562.51 L338.70 563.53 L338.70 564.56 L338.70 565.58" stroke="#5F6BFF"/><path d="M338.70 563.53 L338.70 564.56 L338.70 565.58 L338.70 566.60 L338.70 567.63" stroke="#606BFF"/><path d="M338.70 566.60 L338.70 567.63 L338.70 568.65 L338.70 569.67 L338.70 570.70" stroke="#606AFF"/><path d="M338.70 568.65 L338.70 569.67 L338.70 570.70 L338.70 571.72 L338.70 572.74" stroke="#616AFE"/><path d="M338.70 571.72 L338.70 572.74 L338.70 573.77 L338.70 574.79 L338.70 575.81" stroke="#626AFE"/><path d="M338.70 573.77 L338.70 574.79 L338.70 575.81 L338.70 576.84 L338.70 577.86" stroke="#626AFE"/><path d="M338.70 576.84 L338.70 577.86 L338.70 578.88 L338.70 579.91 L338.70 580.93" stroke="#636AFE"/><path d="M338.70 578.88 L338.70 579.91 L338.70 580.93 L338.70 581.95 L338.70 582.98" stroke="#636AFE"/><path d="M338.70 581.95 L338.70 582.98 L338.70 584.00 L338.68 583.00 L338.63 581.99" stroke="#646AFE"/><path d="M338.70 584.00 L338.68 583.00 L338.63 581.99 L338.55 580.99 L338.44 579.99" stroke="#656AFE"/><path d="M338.55 580.99 L338.44 579.99 L338.29 579.00 L338.11 578.01 L337.90 577.03" stroke="#656AFE"/><path d="M338.29 579.00 L338.11 578.01 L337.90 577.03 L337.65 576.05 L337.38 575.09" stroke="#6669FE"/><path d="M337.65 576.05 L337.38 575.09 L337.07 574.13 L336.73 573.19 L336.36 572.25" stroke="#6669FE"/><path d="M336.73 573.19 L336.36 572.25 L335.96 571.33 L335.53 570.42 L335.07 569.53" stroke="#6769FD"/><path d="M335.96 571.33 L335.53 570.42 L335.07 569.53 L334.59 568.65 L334.07 567.79" stroke="#6869FD"/><path d="M334.59 568.65 L334.07 567.79 L333.53 566.94 L332.95 566.12 L332.36 565.31" stroke="#6869FD"/><path d="M333.53 566.94 L332.95 566.12 L332.36 565.31 L331.73 564.52 L331.08 563.76" stroke="#6969FD"/><path d="M331.73 564.52 L331.08 563.76 L330.41 563.01 L329.71 562.29 L328.99 561.59" stroke="#6969FD"/><path d="M330.41 563.01 L329.71 562.29 L328.99 561.59 L328.24 560.92 L327.48 560.27" stroke="#6A69FD"/><path d="M328.24 560.92 L327.48 560.27 L326.69 559.64 L325.88 559.05 L325.06 558.47" stroke="#6A69FD"/><path d="M326.69 559.64 L325.88 559.05 L325.06 558.47 L324.21 557.93 L323.35 557.41" stroke="#6B69FD"/><path d="M324.21 557.93 L323.35 557.41 L322.47 556.93 L321.58 556.47 L320.67 556.04" stroke="#6C68FC"/><path d="M322.47 556.93 L321.58 556.47 L320.67 556.04 L319.75 555.64 L318.81 555.27" stroke="#6C68FC"/><path d="M319.75 555.64 L318.81 555.27 L317.87 554.93 L316.91 554.62 L315.95 554.35" stroke="#6D68FC"/><path d="M317.87 554.93 L316.91 554.62 L315.95 554.35 L314.97 554.10 L313.99 553.89" stroke="#6D68FC"/><path d="M314.97 554.10 L313.99 553.89 L313.00 553.71 L312.01 553.56 L311.01 553.45" stroke="#6E68FC"/><path d="M313.00 553.71 L312.01 553.56 L311.01 553.45 L310.01 553.37 L309.00 553.32 L308.00 553.30" stroke="#6E68FC"/><path d="M310.01 553.37 L309.00 553.32 L308.00 553.30 L307.00 553.32 L305.99 553.37" stroke="#6F68FC"/><path d="M307.00 553.32 L305.99 553.37 L304.99 553.45 L303.99 553.56 L303.00 553.71" stroke="#6F68FC"/><path d="M304.99 553.45 L303.99 553.56 L303.00 553.71 L302.01 553.89 L301.03 554.10" stroke="#7068FB"/><path d="M302.01 553.89 L301.03 554.10 L300.05 554.35 L299.09 554.62 L298.13 554.93" stroke="#7067FB"/><path d="M300.05 554.35 L299.09 554.62 L298.13 554.93 L297.19 555.27 L296.25 555.64" stroke="#7167FB"/><path d="M297.19 555.27 L296.25 555.64 L295.33 556.04 L294.42 556.47 L293.53 556.93" stroke="#7167FB"/><path d="M295.33 556.04 L294.42 556.47 L293.53 556.93 L292.65 557.41 L291.79 557.93" stroke="#7267FB"/><path d="M292.65 557.41 L291.79 557.93 L290.94 558.47 L290.12 559.05 L289.31 559.64" stroke="#7267FB"/><path d="M290.94 558.47 L290.12 559.05 L289.31 559.64 L288.52 560.27 L287.76 560.92" stroke="#7367FB"/><path d="M288.52 560.27 L287.76 560.92 L287.01 561.59 L286.29 562.29 L285.59 563.01" stroke="#7367FB"/><path d="M287.01 561.59 L286.29 562.29 L285.59 563.01 L284.92 563.76 L284.27 564.52" stroke="#7467FA"/><path d="M284.92 563.76 L284.27 564.52 L283.64 565.31 L283.05 566.12 L282.47 566.94" stroke="#7467FA"/><path d="M283.64 565.31 L283.05 566.12 L282.47 566.94 L281.93 567.79 L281.41 568.65" stroke="#7567FA"/><path d="M281.93 567.79 L281.41 568.65 L280.93 569.53 L280.47 570.42 L280.04 571.33" stroke="#7567FA"/><path d="M280.93 569.53 L280.47 570.42 L280.04 571.33 L279.64 572.25 L279.27 573.19 L278.93 574.13" stroke="#7666FA"/><path d="M279.64 572.25 L279.27 573.19 L278.93 574.13 L278.62 575.09 L278.35 576.05" stroke="#7666FA"/><path d="M278.62 575.09 L278.35 576.05 L278.10 577.03 L277.89 578.01 L277.71 579.00" stroke="#7766F9"/><path d="M278.10 577.03 L277.89 578.01 L277.71 579.00 L277.56 579.99 L277.45 580.99" stroke="#7766F9"/><path d="M277.56 579.99 L277.45 580.99 L277.37 581.99 L277.32 583.00 L277.30 584.00" stroke="#7866F9"/><path d="M277.37 581.99 L277.32 583.00 L277.30 584.00 L277.32 585.00 L277.37 586.01" stroke="#7866F9"/><path d="M277.32 585.00 L277.37 586.01 L277.45 587.01 L277.56 588.01 L277.71 589.00" stroke="#7966F9"/><path d="M277.45 587.01 L277.56 588.01 L277.71 589.00 L277.89 589.99 L278.10 590.97" stroke="#7966F9"/><path d="M277.89 589.99 L278.10 590.97 L278.35 591.95 L278.62 592.91 L278.93 593.87" stroke="#7A66F9"/><path d="M278.35 591.95 L278.62 592.91 L278.93 593.87 L279.27 594.81 L279.64 595.75" stroke="#7A66F8"/><path d="M279.27 594.81 L279.64 595.75 L280.04 596.67 L280.47 597.58 L280.93 598.47" stroke="#7B66F8"/><path d="M280.04 596.67 L280.47 597.58 L280.93 598.47 L281.41 599.35 L281.93 600.21" stroke="#7B65F8"/><path d="M281.41 599.35 L281.93 600.21 L282.47 601.06 L283.05 601.88 L283.64 602.69" stroke="#7C65F8"/><path d="M282.47 601.06 L283.05 601.88 L283.64 602.69 L284.27 603.48 L284.92 604.24 L285.59 604.99" stroke="#7C65F8"/><path d="M284.27 603.48 L284.92 604.24 L285.59 604.99 L286.29 605.71 L287.01 606.41" stroke="#7D65F8"/><path d="M286.29 605.71 L287.01 606.41 L287.76 607.08 L288.52 607.73 L289.31 608.36" stroke="#7D65F7"/><path d="M287.76 607.08 L288.52 607.73 L289.31 608.36 L290.12 608.95 L290.94 609.53" stroke="#7E65F7"/><path d="M290.12 608.95 L290.94 609.53 L291.79 610.07 L292.65 610.59 L293.53 611.07" stroke="#7E65F7"/><path d="M291.79 610.07 L292.65 610.59 L293.53 611.07 L294.42 611.53 L295.33 611.96" stroke="#7F65F7"/><path d="M294.42 611.53 L295.33 611.96 L296.25 612.36 L297.19 612.73 L298.13 613.07" stroke="#7F65F7"/><path d="M296.25 612.36 L297.19 612.73 L298.13 613.07 L299.09 613.38 L300.05 613.65" stroke="#8065F7"/><path d="M299.09 613.38 L300.05 613.65 L301.03 613.90 L302.01 614.11 L303.00 614.29" stroke="#8065F6"/><path d="M301.03 613.90 L302.01 614.11 L303.00 614.29 L303.99 614.44 L304.99 614.55" stroke="#8064F6"/><path d="M303.99 614.44 L304.99 614.55 L305.99 614.63 L307.00 614.68 L308.00 614.70" stroke="#8164F6"/><path d="M305.99 614.63 L307.00 614.68 L308.00 614.70 L309.00 614.68 L310.01 614.63" stroke="#8164F6"/><path d="M309.00 614.68 L310.01 614.63 L311.01 614.55 L312.01 614.44 L313.00 614.29" stroke="#8264F6"/><path d="M311.01 614.55 L312.01 614.44 L313.00 614.29 L313.99 614.11 L314.97 613.90" stroke="#8264F5"/><path d="M313.99 614.11 L314.97 613.90 L315.95 613.65 L316.91 613.38 L317.87 613.07" stroke="#8364F5"/><path d="M315.95 613.65 L316.91 613.38 L317.87 613.07 L318.81 612.73 L319.75 612.36 L320.67 611.96" stroke="#8364F5"/><path d="M318.81 612.73 L319.75 612.36 L320.67 611.96 L321.58 611.53 L322.47 611.07" stroke="#8464F5"/><path d="M321.58 611.53 L322.47 611.07 L323.35 610.59 L324.21 610.07 L325.06 609.53" stroke="#8464F5"/><path d="M323.35 610.59 L324.21 610.07 L325.06 609.53 L325.88 608.95 L326.69 608.36" stroke="#8464F5"/><path d="M325.88 608.95 L326.69 608.36 L327.48 607.73 L328.24 607.08 L328.99 606.41" stroke="#8564F4"/><path d="M327.48 607.73 L328.24 607.08 L328.99 606.41 L329.71 605.71 L330.41 604.99" stroke="#8563F4"/><path d="M329.71 605.71 L330.41 604.99 L331.08 604.24 L331.73 603.48 L332.36 602.69" stroke="#8663F4"/><path d="M331.08 604.24 L331.73 603.48 L332.36 602.69 L332.95 601.88 L333.53 601.06" stroke="#8663F4"/><path d="M332.95 601.88 L333.53 601.06 L334.07 600.21 L334.59 599.35 L335.07 598.47" stroke="#8763F4"/><path d="M334.07 600.21 L334.59 599.35 L335.07 598.47 L335.53 597.58 L335.96 596.67" stroke="#8763F3"/><path d="M335.53 597.58 L335.96 596.67 L336.36 595.75 L336.73 594.81 L337.07 593.87" stroke="#8863F3"/><path d="M336.36 595.75 L336.73 594.81 L337.07 593.87 L337.38 592.91 L337.65 591.95" stroke="#8863F3"/><path d="M337.38 592.91 L337.65 591.95 L337.90 590.97 L338.11 589.99 L338.29 589.00" stroke="#8863F3"/><path d="M337.90 590.97 L338.11 589.99 L338.29 589.00 L338.44 588.01 L338.55 587.01 L338.63 586.01" stroke="#8963F3"/><path d="M338.44 588.01 L338.55 587.01 L338.63 586.01 L338.68 585.00 L338.70 584.00" stroke="#8963F4"/><path d="M338.68 585.00 L338.70 584.00 L338.70 585.03 L338.70 586.07 L338.70 587.10" stroke="#8A63F4"/><path d="M338.70 585.03 L338.70 586.07 L338.70 587.10 L338.70 588.13 L338.70 589.17" stroke="#8A63F4"/><path d="M338.70 588.13 L338.70 589.17 L338.70 590.20 L338.70 591.23" stroke="#8B62F4"/><path d="M338.70 590.20 L338.70 591.23 L338.70 592.27 L338.70 593.30 L338.70 594.33" stroke="#8B62F5"/><path d="M338.70 592.27 L338.70 593.30 L338.70 594.33 L338.70 595.37 L338.70 596.40" stroke="#8C62F5"/><path d="M338.70 595.37 L338.70 596.40 L338.70 597.43 L338.70 598.47 L338.70 599.50" stroke="#8C62F5"/><path d="M338.70 597.43 L338.70 598.47 L338.70 599.50 L338.70 600.53 L338.70 601.57" stroke="#8D62F5"/><path d="M338.70 600.53 L338.70 601.57 L338.70 602.60 L338.70 603.63 L338.70 604.67" stroke="#8D62F5"/><path d="M338.70 602.60 L338.70 603.63 L338.70 604.67 L338.70 605.70 L338.76 606.71" stroke="#8E62F6"/><path d="M338.70 605.70 L338.76 606.71 L338.93 607.70 L339.21 608.67 L339.59 609.60" stroke="#8E62F6"/><path d="M338.93 607.70 L339.21 608.67 L339.59 609.60 L340.08 610.49 L340.66 611.31" stroke="#8F62F6"/><path d="M340.08 610.49 L340.66 611.31 L341.34 612.06 L342.09 612.74 L342.91 613.32" stroke="#8F62F6"/><path d="M341.34 612.06 L342.09 612.74 L342.91 613.32 L343.80 613.81 L344.73 614.19" stroke="#9062F7"/><path d="M343.80 613.81 L344.73 614.19 L345.70 614.47 L346.69 614.64 L347.70 614.70" stroke="#9061F7"/><path d="M345.70 614.47 L346.69 614.64 L347.70 614.70 L348.71 614.64 L349.70 614.47" stroke="#9161F7"/><path d="M348.71 614.64 L349.70 614.47 L350.67 614.19 L351.60 613.81 L352.49 613.32" stroke="#9161F7"/><path d="M350.67 614.19 L351.60 613.81 L352.49 613.32 L353.31 612.74 L354.06 612.06" stroke="#9261F7"/><path d="M353.31 612.74 L354.06 612.06 L354.74 611.31 L355.32 610.49 L355.81 609.60" stroke="#9261F8"/><path d="M354.74 611.31 L355.32 610.49 L355.81 609.60 L356.19 608.67 L356.47 607.70" stroke="#9361F8"/><path d="M356.19 608.67 L356.47 607.70 L356.64 606.71 L356.70 605.70 L356.70 604.69" stroke="#9361F8"/><path d="M356.70 605.70 L356.70 604.69 L356.70 603.67 L356.70 602.66 L356.70 601.65" stroke="#9461F8"/><path d="M356.70 603.67 L356.70 602.66 L356.70 601.65 L356.70 600.63 L356.70 599.62" stroke="#9461F8"/><path d="M356.70 600.63 L356.70 599.62 L356.70 598.61 L356.70 597.59 L356.70 596.58" stroke="#9561F9"/><path d="M356.70 598.61 L356.70 597.59 L356.70 596.58 L356.70 595.57 L356.70 594.55" stroke="#9560F9"/><path d="M356.70 595.57 L356.70 594.55 L356.70 593.54 L356.70 592.53 L356.70 591.51" stroke="#9660F9"/><path d="M356.70 593.54 L356.70 592.53 L356.70 591.51 L356.70 590.50 L356.70 589.49" stroke="#9660F9"/><path d="M356.70 590.50 L356.70 589.49 L356.70 588.47 L356.70 587.46 L356.70 586.45" stroke="#9760F9"/><path d="M356.70 588.47 L356.70 587.46 L356.70 586.45 L356.70 585.43 L356.70 584.42" stroke="#9760F9"/><path d="M356.70 585.43 L356.70 584.42 L356.70 583.41 L356.70 582.39 L356.70 581.38" stroke="#9860FA"/><path d="M356.70 583.41 L356.70 582.39 L356.70 581.38 L356.70 580.37 L356.70 579.35" stroke="#9860FA"/><path d="M356.70 580.37 L356.70 579.35 L356.70 578.34 L356.70 577.33 L356.70 576.31" stroke="#9960FA"/><path d="M356.70 578.34 L356.70 577.33 L356.70 576.31 L356.70 575.30 L356.72 574.30" stroke="#9960FA"/><path d="M356.70 575.30 L356.72 574.30 L356.79 573.30 L356.90 572.30 L357.06 571.32" stroke="#9A60FA"/><path d="M356.79 573.30 L356.90 572.30 L357.06 571.32 L357.27 570.33 L357.52 569.36" stroke="#9A5FFB"/><path d="M357.27 570.33 L357.52 569.36 L357.81 568.41 L358.14 567.46 L358.52 566.54" stroke="#9B5FFB"/><path d="M357.81 568.41 L358.14 567.46 L358.52 566.54 L358.94 565.63 L359.40 564.74" stroke="#9B5FFB"/><path d="M358.94 565.63 L359.40 564.74 L359.90 563.87 L360.44 563.03 L361.02 562.21" stroke="#9C5FFB"/><path d="M359.90 563.87 L360.44 563.03 L361.02 562.21 L361.63 561.42 L362.28 560.65" stroke="#9C5FFB"/><path d="M361.63 561.42 L362.28 560.65 L362.97 559.92 L363.68 559.22 L364.43 558.55" stroke="#9D5FFB"/><path d="M362.97 559.92 L363.68 559.22 L364.43 558.55 L365.21 557.92 L366.01 557.33 L366.84 556.77" stroke="#9D5FFC"/><path d="M365.21 557.92 L366.01 557.33 L366.84 556.77 L367.70 556.25 L368.58 555.77" stroke="#9E5FFC"/><path d="M367.70 556.25 L368.58 555.77 L369.48 555.33 L370.40 554.93 L371.33 554.57" stroke="#9E5FFC"/><path d="M369.48 555.33 L370.40 554.93 L371.33 554.57 L372.28 554.26 L373.25 553.99" stroke="#9F5EFC"/><path d="M372.28 554.26 L373.25 553.99 L374.22 553.76 L375.21 553.58 L376.20 553.44" stroke="#9F5EFC"/><path d="M374.22 553.76 L375.21 553.58 L376.20 553.44 L377.20 553.35 L378.20 553.31" stroke="#A05EFC"/><path d="M377.20 553.35 L378.20 553.31 L379.20 553.31 L380.20 553.35 L381.20 553.44" stroke="#A05EFD"/><path d="M379.20 553.31 L380.20 553.35 L381.20 553.44 L382.19 553.58 L383.18 553.76" stroke="#A15EFD"/><path d="M382.19 553.58 L383.18 553.76 L384.15 553.99 L385.12 554.26 L386.07 554.57" stroke="#A15EFD"/><path d="M384.15 553.99 L385.12 554.26 L386.07 554.57 L387.00 554.93 L387.92 555.33" stroke="#A25EFD"/><path d="M387.00 554.93 L387.92 555.33 L388.82 555.77 L389.70 556.25 L390.56 556.77" stroke="#A25EFD"/><path d="M388.82 555.77 L389.70 556.25 L390.56 556.77 L391.39 557.33 L392.19 557.92 L392.97 558.55" stroke="#A35EFD"/><path d="M391.39 557.33 L392.19 557.92 L392.97 558.55 L393.72 559.22 L394.43 559.92" stroke="#A35DFD"/><path d="M393.72 559.22 L394.43 559.92 L395.12 560.65 L395.77 561.42 L396.38 562.21" stroke="#A45DFE"/><path d="M395.12 560.65 L395.77 561.42 L396.38 562.21 L396.96 563.03 L397.50 563.87" stroke="#A45DFE"/><path d="M396.96 563.03 L397.50 563.87 L398.00 564.74 L398.46 565.63 L398.88 566.54" stroke="#A55DFE"/><path d="M398.00 564.74 L398.46 565.63 L398.88 566.54 L399.26 567.46 L399.59 568.41" stroke="#A55DFE"/><path d="M399.26 567.46 L399.59 568.41 L399.88 569.36 L400.13 570.33 L400.34 571.32" stroke="#A65DFE"/><path d="M399.88 569.36 L400.13 570.33 L400.34 571.32 L400.50 572.30 L400.61 573.30" stroke="#A65DFE"/><path d="M400.50 572.30 L400.61 573.30 L400.68 574.30 L400.70 575.30 L400.70 576.31" stroke="#A75DFE"/><path d="M400.68 574.30 L400.70 575.30 L400.70 576.31 L400.70 577.32 L400.70 578.33" stroke="#A75CFF"/><path d="M400.70 577.32 L400.70 578.33 L400.70 579.34 L400.70 580.35 L400.70 581.36" stroke="#A85CFF"/><path d="M400.70 579.34 L400.70 580.35 L400.70 581.36 L400.70 582.37 L400.70 583.38" stroke="#A85CFF"/><path d="M400.70 582.37 L400.70 583.38 L400.70 584.39 L400.70 585.40 L400.70 586.41" stroke="#A95CFF"/><path d="M400.70 584.39 L400.70 585.40 L400.70 586.41 L400.70 587.42 L400.70 588.43" stroke="#AA5CFF"/><path d="M400.70 587.42 L400.70 588.43 L400.70 589.44 L400.70 590.45 L400.70 591.46" stroke="#AB5CFF"/><path d="M400.70 589.44 L400.70 590.45 L400.70 591.46 L400.70 592.47 L400.70 593.48" stroke="#AC5DFF"/><path d="M400.70 592.47 L400.70 593.48 L400.70 594.49 L400.70 595.51 L400.70 596.52" stroke="#AC5DFE"/><path d="M400.70 595.51 L400.70 596.52 L400.70 597.53 L400.70 598.54 L400.70 599.55" stroke="#AD5DFE"/><path d="M400.70 597.53 L400.70 598.54 L400.70 599.55 L400.70 600.56 L400.70 601.57" stroke="#AE5DFE"/><path d="M400.70 600.56 L400.70 601.57 L400.70 602.58 L400.70 603.59 L400.70 604.60" stroke="#AF5DFE"/><path d="M400.70 602.58 L400.70 603.59 L400.70 604.60 L400.70 605.61 L400.70 606.62" stroke="#B05EFE"/><path d="M400.70 605.61 L400.70 606.62 L400.70 607.63 L400.70 608.64 L400.70 609.65" stroke="#B15EFE"/><path d="M400.70 607.63 L400.70 608.64 L400.70 609.65 L400.70 610.66 L400.70 611.67" stroke="#B25EFE"/><path d="M400.70 610.66 L400.70 611.67 L400.70 612.68 L400.70 613.69 L400.70 614.70" stroke="#B35EFD"/><path d="M400.70 612.68 L400.70 613.69 L400.70 614.70 L400.70 613.69 L400.70 612.68" stroke="#B45EFD"/><path d="M400.70 613.69 L400.70 612.68 L400.70 611.67 L400.70 610.66 L400.70 609.65" stroke="#B45EFD"/><path d="M400.70 611.67 L400.70 610.66 L400.70 609.65 L400.70 608.64 L400.70 607.63" stroke="#B55FFD"/><path d="M400.70 608.64 L400.70 607.63 L400.70 606.62 L400.70 605.61 L400.70 604.60" stroke="#B65FFD"/><path d="M400.70 606.62 L400.70 605.61 L400.70 604.60 L400.70 603.59 L400.70 602.58" stroke="#B75FFD"/><path d="M400.70 603.59 L400.70 602.58 L400.70 601.57 L400.70 600.56 L400.70 599.55" stroke="#B85FFC"/><path d="M400.70 601.57 L400.70 600.56 L400.70 599.55 L400.70 598.54 L400.70 597.53" stroke="#B95FFC"/><path d="M400.70 598.54 L400.70 597.53 L400.70 596.52 L400.70 595.51 L400.70 594.49" stroke="#BA60FC"/><path d="M400.70 596.52 L400.70 595.51 L400.70 594.49 L400.70 593.48 L400.70 592.47" stroke="#BB60FC"/><path d="M400.70 593.48 L400.70 592.47 L400.70 591.46 L400.70 590.45 L400.70 589.44" stroke="#BB60FC"/><path d="M400.70 591.46 L400.70 590.45 L400.70 589.44 L400.70 588.43 L400.70 587.42" stroke="#BC60FC"/><path d="M400.70 588.43 L400.70 587.42 L400.70 586.41 L400.70 585.40 L400.70 584.39" stroke="#BD60FB"/><path d="M400.70 586.41 L400.70 585.40 L400.70 584.39 L400.70 583.38 L400.70 582.37" stroke="#BE61FB"/><path d="M400.70 583.38 L400.70 582.37 L400.70 581.36 L400.70 580.35 L400.70 579.34" stroke="#BF61FB"/><path d="M400.70 581.36 L400.70 580.35 L400.70 579.34 L400.70 578.33 L400.70 577.32" stroke="#C061FB"/><path d="M400.70 578.33 L400.70 577.32 L400.70 576.31 L400.70 575.30 L400.72 574.30" stroke="#C161FB"/><path d="M400.70 576.31 L400.70 575.30 L400.72 574.30 L400.79 573.30 L400.90 572.30 L401.06 571.32" stroke="#C161FA"/><path d="M400.79 573.30 L400.90 572.30 L401.06 571.32 L401.27 570.33 L401.52 569.36" stroke="#C262FA"/><path d="M401.27 570.33 L401.52 569.36 L401.81 568.41 L402.14 567.46 L402.52 566.54" stroke="#C362FA"/><path d="M401.81 568.41 L402.14 567.46 L402.52 566.54 L402.94 565.63 L403.40 564.74" stroke="#C462FA"/><path d="M402.94 565.63 L403.40 564.74 L403.90 563.87 L404.44 563.03 L405.02 562.21" stroke="#C562FA"/><path d="M403.90 563.87 L404.44 563.03 L405.02 562.21 L405.63 561.42 L406.28 560.65" stroke="#C663F9"/><path d="M405.63 561.42 L406.28 560.65 L406.97 559.92 L407.68 559.22 L408.43 558.55" stroke="#C763F9"/><path d="M406.97 559.92 L407.68 559.22 L408.43 558.55 L409.21 557.92 L410.01 557.33" stroke="#C763F9"/><path d="M409.21 557.92 L410.01 557.33 L410.84 556.77 L411.70 556.25 L412.58 555.77" stroke="#C863F9"/><path d="M410.84 556.77 L411.70 556.25 L412.58 555.77 L413.48 555.33 L414.40 554.93" stroke="#C963F9"/><path d="M413.48 555.33 L414.40 554.93 L415.33 554.57 L416.28 554.26 L417.25 553.99" stroke="#CA64F8"/><path d="M415.33 554.57 L416.28 554.26 L417.25 553.99 L418.22 553.76 L419.21 553.58 L420.20 553.44" stroke="#CB64F8"/><path d="M418.22 553.76 L419.21 553.58 L420.20 553.44 L421.20 553.35 L422.20 553.31" stroke="#CC64F8"/><path d="M421.20 553.35 L422.20 553.31 L423.20 553.31 L424.20 553.35 L425.20 553.44" stroke="#CC64F8"/><path d="M423.20 553.31 L424.20 553.35 L425.20 553.44 L426.19 553.58 L427.18 553.76" stroke="#CD64F7"/><path d="M426.19 553.58 L427.18 553.76 L428.15 553.99 L429.12 554.26 L430.07 554.57" stroke="#CE65F7"/><path d="M428.15 553.99 L429.12 554.26 L430.07 554.57 L431.00 554.93 L431.92 555.33" stroke="#CF65F7"/><path d="M431.00 554.93 L431.92 555.33 L432.82 555.77 L433.70 556.25 L434.56 556.77" stroke="#D065F7"/><path d="M432.82 555.77 L433.70 556.25 L434.56 556.77 L435.39 557.33 L436.19 557.92" stroke="#D065F6"/><path d="M435.39 557.33 L436.19 557.92 L436.97 558.55 L437.72 559.22 L438.43 559.92" stroke="#D166F6"/><path d="M436.97 558.55 L437.72 559.22 L438.43 559.92 L439.12 560.65 L439.77 561.42" stroke="#D266F6"/><path d="M439.12 560.65 L439.77 561.42 L440.38 562.21 L440.96 563.03 L441.50 563.87" stroke="#D366F6"/><path d="M440.38 562.21 L440.96 563.03 L441.50 563.87 L442.00 564.74 L442.46 565.63 L442.88 566.54" stroke="#D466F6"/><path d="M442.00 564.74 L442.46 565.63 L442.88 566.54 L443.26 567.46 L443.59 568.41" stroke="#D566F5"/><path d="M443.26 567.46 L443.59 568.41 L443.88 569.36 L444.13 570.33 L444.34 571.32" stroke="#D567F5"/><path d="M443.88 569.36 L444.13 570.33 L444.34 571.32 L444.50 572.30 L444.61 573.30" stroke="#D667F5"/><path d="M444.50 572.30 L444.61 573.30 L444.68 574.30 L444.70 575.30 L444.70 576.31" stroke="#D767F4"/><path d="M444.68 574.30 L444.70 575.30 L444.70 576.31 L444.70 577.32 L444.70 578.33" stroke="#D867F4"/><path d="M444.70 577.32 L444.70 578.33 L444.70 579.34 L444.70 580.35 L444.70 581.36" stroke="#D968F4"/><path d="M444.70 579.34 L444.70 580.35 L444.70 581.36 L444.70 582.37 L444.70 583.38" stroke="#D968F4"/><path d="M444.70 582.37 L444.70 583.38 L444.70 584.39 L444.70 585.40 L444.70 586.41" stroke="#DA68F3"/><path d="M444.70 584.39 L444.70 585.40 L444.70 586.41 L444.70 587.42 L444.70 588.43" stroke="#DB68F3"/><path d="M444.70 587.42 L444.70 588.43 L444.70 589.44 L444.70 590.45 L444.70 591.46" stroke="#DC68F3"/><path d="M444.70 589.44 L444.70 590.45 L444.70 591.46 L444.70 592.47 L444.70 593.48" stroke="#DD69F3"/><path d="M444.70 592.47 L444.70 593.48 L444.70 594.49 L444.70 595.51 L444.70 596.52" stroke="#DD69F2"/><path d="M444.70 594.49 L444.70 595.51 L444.70 596.52 L444.70 597.53 L444.70 598.54" stroke="#DE69F2"/><path d="M444.70 597.53 L444.70 598.54 L444.70 599.55 L444.70 600.56 L444.70 601.57" stroke="#DF69F2"/><path d="M444.70 599.55 L444.70 600.56 L444.70 601.57 L444.70 602.58 L444.70 603.59" stroke="#E06AF2"/><path d="M444.70 602.58 L444.70 603.59 L444.70 604.60 L444.70 605.61 L444.70 606.62" stroke="#E06AF1"/><path d="M444.70 604.60 L444.70 605.61 L444.70 606.62 L444.70 607.63 L444.70 608.64" stroke="#E16AF1"/><path d="M444.70 607.63 L444.70 608.64 L444.70 609.65 L444.70 610.66 L444.70 611.67" stroke="#E26AF1"/><path d="M444.70 609.65 L444.70 610.66 L444.70 611.67 L444.70 612.68 L444.70 613.69" stroke="#E36BF0"/><path d="M444.70 612.68 L444.70 613.69 L444.70 614.70" stroke="#E46BF0"/></g><circle cx="338.70" cy="553.30" r="5.3" fill="#5D6BFF"/><circle cx="444.70" cy="614.70" r="5.3" fill="#E46BF0"/></svg>',
  build: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="162.0 522 290.6 126" width="581" height="252"><defs><linearGradient id="bld" gradientUnits="userSpaceOnUse" x1="253.00" y1="0.00" x2="340.00" y2="0.00"><stop offset="0.0000" stop-color="#0A64D0"/><stop offset="0.0833" stop-color="#0E6CD9"/><stop offset="0.1667" stop-color="#1173E1"/><stop offset="0.2500" stop-color="#157BEA"/><stop offset="0.3333" stop-color="#1983F3"/><stop offset="0.4167" stop-color="#1D8BFB"/><stop offset="0.5000" stop-color="#2695FF"/><stop offset="0.5833" stop-color="#359FFF"/><stop offset="0.6667" stop-color="#44AAFF"/><stop offset="0.7500" stop-color="#53B3FF"/><stop offset="0.8333" stop-color="#6FC1FF"/><stop offset="0.9167" stop-color="#9AD5FF"/><stop offset="1.0000" stop-color="#C4E7FF"/></linearGradient></defs><path d="M 175.3 524 L 175.3 620.0" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><circle cx="206.00000000000006" cy="584.0" r="30.700000000000045" fill="none" stroke="#F6F3EC" stroke-width="10.6"/><path d="M 258.30000000000007 548 L 258.30000000000007 585.5 A 29.2 29.2 0 0 0 316.70000000000005 585.5 L 316.70000000000005 562.3 A 9 9 0 0 1 334.70000000000005 562.3 L 334.70000000000005 620" fill="none" stroke="url(#bld)" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><rect x="327.81" y="522.22" width="13.78" height="13.78" rx="1.6" fill="#5DB9FF"/><rect x="351.00000000000006" y="524" width="10.6" height="96" fill="#F6F3EC"/><circle cx="408.60000000000014" cy="584.0" r="30.700000000000045" fill="none" stroke="#F6F3EC" stroke-width="10.6"/><path d="M 439.3000000000002 524 L 439.3000000000002 620.0" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/></svg>',
  coaching: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="162.0 522 570.0 126" width="1140" height="252"><defs><linearGradient id="hi" gradientUnits="userSpaceOnUse" x1="474.00" y1="0.00" x2="561.00" y2="0.00"><stop offset="0.0000" stop-color="#D9AC00"/><stop offset="0.0833" stop-color="#DFB204"/><stop offset="0.1667" stop-color="#E5B809"/><stop offset="0.2500" stop-color="#EBBE0E"/><stop offset="0.3333" stop-color="#F0C413"/><stop offset="0.4167" stop-color="#F5CA1A"/><stop offset="0.5000" stop-color="#F8D02A"/><stop offset="0.5833" stop-color="#FAD536"/><stop offset="0.6667" stop-color="#FDDB40"/><stop offset="0.7500" stop-color="#FFE04A"/><stop offset="0.8333" stop-color="#FFE773"/><stop offset="0.9167" stop-color="#FFED93"/><stop offset="1.0000" stop-color="#FFF3B0"/></linearGradient></defs><path d="M 228.00000000000006 553.3 L 206.00000000000006 553.3 A 30.700000000000045 30.700000000000045 0 0 0 206.00000000000006 614.7 L 228.00000000000006 614.7" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><circle cx="275.0000000000001" cy="584.0" r="30.700000000000045" fill="none" stroke="#F6F3EC" stroke-width="10.6"/><circle cx="358.00000000000017" cy="584.0" r="30.700000000000045" fill="none" stroke="#F6F3EC" stroke-width="10.6"/><path d="M 388.7000000000002 548.0 L 388.7000000000002 620.0" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M 463.0000000000003 553.3 L 441.0000000000003 553.3 A 30.700000000000045 30.700000000000045 0 0 0 441.0000000000003 614.7 L 463.0000000000003 614.7" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M 479.3000000000003 524 L 479.3000000000003 620.0 L 479.3000000000003 582.5 A 29.2 29.2 0 0 1 537.7000000000003 582.5 L 537.7000000000003 605.7 A 9 9 0 0 0 555.7000000000003 605.7 L 555.7000000000003 548" fill="none" stroke="url(#hi)" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/><circle cx="555.7000000000003" cy="530.2" r="6.6" fill="#FFE04A"/><path d="M 515.851562 619.96875 L 505.246094 619.96875 L 505.246094 583.121094 C 505.246094 569.980469 494.550781 559.285156 481.410156 559.285156 C 468.265625 559.285156 457.570312 569.980469 457.570312 583.121094 L 457.570312 619.96875 L 446.964844 619.96875 L 446.964844 583.121094 C 446.964844 564.128906 462.414062 548.675781 481.410156 548.675781 C 500.402344 548.675781 515.851562 564.128906 515.851562 583.121094 Z M 515.851562 619.96875 " transform="translate(125.00000000000023 0)" fill="#F6F3EC"/><circle cx="688.0000000000002" cy="584.0" r="30.700000000000045" fill="none" stroke="#F6F3EC" stroke-width="10.6"/><path d="M 718.7000000000003 548.0 L 718.7000000000003 625 A 15 15 0 0 1 703.7000000000003 640 L 674.0000000000002 640" fill="none" stroke="#F6F3EC" stroke-width="10.6" stroke-linecap="butt" stroke-linejoin="round"/></svg>'
};

// src/folders.js
var ROOM_VIEW_TYPE = "micor-room-dash";
var STAGES = [
  { key: "input", label: "Input" },
  { key: "control", label: "Control" },
  { key: "output", label: "Output" },
  { key: "refine", label: "Refine", about: "No folder in this vault. Since the Workbench layout, 09 AI holds what your AI did, what it learned and your weekly reviews." }
];
var ROLES = [
  { key: "daily", older: [], title: "The Daily Notes.", hand: "raw thought, stamped later" },
  { key: "inbox", older: ["01 INBOX"], title: "The Inbox.", hand: "it empties, always" },
  { key: "inner", older: ["02 Inner World", "04 Inner World"], title: "My Life.", hand: "what you know and live" },
  { key: "journal", older: [], title: "The Journal.", hand: "what happened, in your words", optional: true },
  { key: "notes", older: [], title: "The Notes.", hand: "what you know", optional: true },
  { key: "contacts", older: [], title: "The Contacts.", hand: "who you know", optional: true },
  { key: "outer", older: ["03 Outer World", "06 Outer World"], title: "The Sources.", hand: "what others made", optional: true },
  { key: "assets", older: ["04 Assets", "05 Assets"], title: "The Shelves.", hand: "files your notes lean on" },
  { key: "databases", older: ["05 Databases", "07 Databases"], title: "The Databases.", hand: "tables, not notes", optional: true },
  { key: "planner", older: ["06 Planner", "02 Planner"], title: "The Planner.", hand: "what gets done", optional: true },
  { key: "workbench", older: [], title: "The Workbench.", hand: "where the work happens", optional: true },
  { key: "ai", older: [], title: "The AI.", hand: "what it did, what it learned", optional: true }
];
var BUILTIN_SCHEMA = IcorKit.defaultSchema();
var BUILTIN_NAMES = schemaFolderPaths(BUILTIN_SCHEMA, "");
var FOLDERS = ROLES.map(({ older, ...role }) => {
  const path = BUILTIN_NAMES[role.key];
  return { ...role, path, legacy: [...IcorKit.folderVariants(path).slice(1), ...older], stage: IcorKit.stageIn(BUILTIN_SCHEMA, path) };
});
for (const f of FOLDERS) {
  f.defaultPath = f.path;
  f.builtinStage = f.stage;
}
var BUILTIN_FOLDERS = FOLDERS.map((f) => ({ ...f }));
function paletteOf(schema) {
  return schema && typeof schema === "object" ? IcorKit.paletteIn(schema) : {};
}
function schemaStageOf(schema, path) {
  return schema && path ? IcorKit.stageIn(schema, path) : null;
}
function typeColour(schema, type) {
  return schema && schema.types ? IcorKit.typeColorIn(schema, type) : null;
}
function folderColour(schema, path) {
  const types = schema && schema.types || {};
  const own = Object.keys(types).find((t) => types[t] && IcorKit.folderIn(schema, t) === path);
  const c = own ? typeColour(schema, own) : null;
  if (c) return c;
  const st = schemaStageOf(schema, path);
  const pal = paletteOf(schema);
  return st && pal[st] ? { key: st, hex: pal[st] } : null;
}
function colourVars(prefix, c) {
  if (!c) return {};
  return { [prefix]: c.hex, [prefix + "-text"]: c.key ? "var(--ik-place-" + c.key + ", " + c.hex + ")" : c.hex };
}
function setVars(el, vars) {
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
}
function applySchemaStages(schema) {
  for (const f of FOLDERS) f.stage = schemaStageOf(schema, nameOf(f)) || f.builtinStage;
}
function schemaFolderPaths(schema, daily) {
  const folderOf = (t) => schema && schema.types ? IcorKit.folderIn(schema, t) || "" : "";
  const ownTop = (t) => {
    const f = folderOf(t);
    return f && !f.includes("/") ? f : "";
  };
  const parentTop = (t) => {
    const f = folderOf(t).split("/");
    return f.length === 2 ? f[0] : "";
  };
  const named = (re) => Object.keys(schema && schema.folders || {}).find((n) => re.test(n)) || "";
  const d = String(daily || "").trim().replace(/\/+$/, "");
  const out = {
    daily: d && d.split("/")[0] || ownTop("scratchpad"),
    inbox: named(/\binbox\b/i),
    inner: parentTop("goal") || parentTop("key-element"),
    journal: ownTop("journal"),
    notes: ownTop("note"),
    contacts: parentTop("person"),
    outer: ownTop("source"),
    assets: named(/\b(files|assets)\b/i),
    databases: named(/\bdatabases\b/i),
    planner: named(/\bplanner\b/i),
    workbench: named(/\bworkbench\b/i),
    ai: parentTop("log") || named(/\bAI\b/)
  };
  for (const k of Object.keys(out)) if (!out[k]) delete out[k];
  return out;
}
function nameOf(folder) {
  return folder.schemaPath || folder.defaultPath || folder.path;
}
function plainTitle(folder) {
  return "The " + String(folder).replace(/^\d+\s+/, "") + ".";
}
function applySchemaFolders(schema, daily) {
  const names = schemaFolderPaths(schema, daily);
  const listed = [];
  for (const [stage, st] of Object.entries(schema && schema.stages || {})) {
    for (const f of st && st.folders || []) if (typeof f === "string" && f && !f.includes("/") && !listed.some(([x]) => x === f)) listed.push([f, stage]);
  }
  FOLDERS.length = 0;
  if (!listed.length) {
    for (const b of BUILTIN_FOLDERS) FOLDERS.push({ ...b, schemaPath: names[b.key] || null });
    return;
  }
  const roleOf = {};
  for (const [role, f] of Object.entries(names)) if (!roleOf[f]) roleOf[f] = role;
  for (const [f, stage] of listed) {
    const base = BUILTIN_FOLDERS.find((b) => b.key === roleOf[f]);
    FOLDERS.push(base ? { ...base, path: f, schemaPath: f, stage, builtinStage: stage } : { key: "folder:" + f, stage, builtinStage: stage, path: f, defaultPath: f, schemaPath: f, legacy: [], title: plainTitle(f), hand: "a folder of yours", optional: true });
  }
}
function stageOf(folder) {
  return STAGES.find((s) => s.key === (folder && folder.stage)) || null;
}
function folderKicker(folder) {
  const stage = stageOf(folder);
  return ((stage ? stage.label + " · " : "") + folder.path).toUpperCase();
}
function findFolder(vault, folder) {
  const root = vault && vault.getRoot ? vault.getRoot() : null;
  const names = new Set((root && root.children || []).filter((c) => c.children !== void 0).map((c) => c.name));
  for (const name of [...folder.schemaPath ? [folder.schemaPath] : [], folder.defaultPath || folder.path, ...folder.legacy || []]) {
    if (names.has(name)) return name;
  }
  return null;
}
function folderFor(path) {
  if (!path) return null;
  const head = String(path).split("/")[0];
  return FOLDERS.find((f) => f.path === head) || FOLDERS.find((f) => f.schemaPath === head || f.defaultPath === head || (f.legacy || []).includes(head)) || null;
}

// src/sign-in.js
var import_obsidian3 = require("obsidian");
function b64url(bytes) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function openInSystemBrowser(url) {
  if (import_obsidian3.Platform.isDesktop && typeof process !== "undefined" && process.platform === "darwin") {
    try {
      require("child_process").execFile("/usr/bin/open", [url]);
      return true;
    } catch (e) {
    }
  }
  try {
    const electron = require("electron");
    const shell = electron.shell || electron.remote && electron.remote.shell;
    if (shell && shell.openExternal) {
      const r = shell.openExternal(url);
      if (r && r.catch) r.catch(() => {
        try {
          window.open(url);
        } catch (e) {
        }
      });
      return true;
    }
  } catch (e) {
  }
  try {
    return !!window.open(url);
  } catch (e) {
    return false;
  }
}
async function makePkce() {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  const challenge = b64url(new Uint8Array(digest));
  const state = b64url(crypto.getRandomValues(new Uint8Array(16)));
  return { verifier, challenge, state };
}
function escapeHtml(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function callbackHtml(ok, detail) {
  const title = ok ? "Connected" : "Not connected";
  const msg = ok ? "Your vault is now connected to myICOR. You can close this tab and return to Obsidian." : "The connection was not completed" + (detail ? " (" + escapeHtml(detail) + ")" : "") + ". You can close this tab and try again from Obsidian.";
  return '<!doctype html><html><head><meta charset="utf-8"><title>myICOR — ' + title + "</title><style>body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#0c0e12;color:#f6f3ec;font:16px/1.6 -apple-system,BlinkMacSystemFont,system-ui,sans-serif}.card{max-width:26rem;padding:2.5rem;text-align:center}svg{width:96px;color:" + (ok ? "#ff5a2d" : "#8e897d") + '}h1{font-size:1.4rem;margin:.75rem 0 .5rem}p{color:#c9c4b8;margin:0}</style></head><body><div class="card">' + MARK_SVG + "<h1>" + title + "</h1><p>" + msg + "</p></div></body></html>";
}

// src/plugin.js
var import_obsidian6 = require("obsidian");

// src/views/dashboard-view.js
var import_obsidian4 = require("obsidian");
var DashboardView = class extends import_obsidian4.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }
  /* The lessons read for "Up next" are the plugin's, so api.journey() can name the lesson too. */
  get lessonCache() {
    if (!(this.plugin.lessonCache instanceof Map)) this.plugin.lessonCache = /* @__PURE__ */ new Map();
    return this.plugin.lessonCache;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "myICOR";
  }
  getIcon() {
    return "infinity";
  }
  async onOpen() {
    this.root = this.contentEl;
    this.root.addClass("micor-dash");
    this.root.setAttribute("data-ink-plugin", "");
    await this.render();
  }
  openLink(url) {
    if (url) window.open(url);
  }
  setPage(page) {
    if (!PAGES.some((p) => p.key === (PAGE_ALIASES[page] || page))) return;
    this.page = PAGE_ALIASES[page] || page;
    this.render();
  }
  async render() {
    this.root.empty();
    if (!this.plugin.isConnected()) {
      this.renderConnectHero();
      return;
    }
    this.renderShell();
  }
  /* ------------------------------------------------------------- shell -- */
  /* One bar: the mark and myICOR, the pages, and three quiet icon buttons. No masthead and no drawn stroke: the page
     head says where you are, and the marker is kept for an action. */
  renderShell() {
    const current = pageFor(this.page || "home");
    const top = this.root.createDiv({ cls: "micor-top" });
    const brand = top.createDiv({ cls: "micor-top-brand" });
    const m = brand.createDiv({ cls: "micor-top-mark" });
    drawMark(m, MARK_WEIGHT.medium);
    brand.createSpan({ cls: "micor-top-name", text: "myICOR" });
    const nav = top.createEl("nav", { cls: "micor-pages", attr: { "aria-label": "Pages" } });
    for (const page2 of PAGES) {
      const item = nav.createEl("button", { cls: "micor-pages-item" + (page2.key === current.key ? " is-active" : "") });
      if (page2.key === current.key) item.setAttribute("aria-current", "page");
      (0, import_obsidian4.setIcon)(item.createSpan({ cls: "micor-pages-icon" }), page2.icon);
      item.createSpan({ cls: "micor-pages-label", text: page2.label });
      item.addEventListener("click", () => this.setPage(page2.key));
    }
    const actions = top.createDiv({ cls: "micor-top-actions" });
    const iconBtn = (icon, label, fn) => {
      const b = actions.createEl("button", { cls: "micor-iconbtn", attr: { "aria-label": label } });
      (0, import_obsidian4.setIcon)(b, icon);
      b.addEventListener("click", fn);
      return b;
    };
    iconBtn("external-link", "Open app.myicor.com", () => this.openLink(BASE_URL));
    iconBtn("refresh-cw", "Refresh this page", () => {
      this.plugin.lastHome = null;
      if (this.pageCache) this.pageCache.clear();
      this.render();
    });
    iconBtn("log-out", "Disconnect this vault", async () => {
      await this.plugin.disconnect();
      this.plugin.lastHome = null;
      this.render();
    });
    const page = this.root.createDiv({ cls: "micor-page micor-page--" + current.key });
    if (current.key === "home") {
      this.renderHome(page);
      return;
    }
    this.pageHead(page, current.eyebrow, current.title);
    this.renderPage(page.createDiv({ cls: "micor-page-body" }), current.key);
  }
  async renderPage(body, page) {
    if (page === "search") {
      this.renderSearch(body, true);
      return;
    }
    if (page === "latest") {
      await this.renderLatestPage(body);
      return;
    }
    if (page === "announcements") {
      await this.renderBoardPage(body);
      return;
    }
  }
  /* A page head (INKLINE .ik-pagehead): the eyebrow, the title; returns the head so a page can add its actions. */
  pageHead(parent, eyebrow, title) {
    const head = parent.createDiv({ cls: "micor-pagehead" });
    const words = head.createDiv({ cls: "micor-pagehead-words" });
    if (eyebrow) words.createDiv({ cls: "micor-eyebrow", text: eyebrow });
    words.createEl("h1", { cls: "micor-pagehead-title", text: title });
    return head;
  }
  /* A section head (INKLINE .ik-section-head): the title, and a link or a quiet line at the end. */
  sectionHead(parent, title, end) {
    const head = parent.createDiv({ cls: "micor-section-head" });
    head.createEl("h2", { text: title });
    if (end && end.url) {
      const a = head.createEl("button", { cls: "micor-link", text: end.label });
      a.addEventListener("click", () => this.openLink(end.url));
    } else if (end && end.label) {
      head.createSpan({ cls: "micor-small", text: end.label });
    }
    return head;
  }
  /* ------------------------------------------------- shared page bits --- */
  skeletonRows(parent, n) {
    const box = parent.createDiv({ cls: "micor-skeleton", attr: { role: "status", "aria-live": "polite", "aria-label": "Loading" } });
    for (let i = 0; i < n; i++) {
      const row = box.createDiv({ cls: "micor-skeleton-row" });
      row.createDiv({ cls: "micor-track micor-track-kicker" });
      row.createDiv({ cls: "micor-track micor-track-title" });
    }
    return box;
  }
  emptyState(parent, icon, text, hand) {
    const box = parent.createDiv({ cls: "micor-blank" });
    (0, import_obsidian4.setIcon)(box.createDiv({ cls: "micor-blank-icon" }), icon);
    box.createDiv({ cls: "micor-blank-text", text });
    if (hand) box.createDiv({ cls: "micor-hand-note", text: hand });
    return box;
  }
  renderPageError(body, err) {
    const box = body.createDiv({ cls: "micor-blank" });
    (0, import_obsidian4.setIcon)(box.createDiv({ cls: "micor-blank-icon" }), "unplug");
    box.createDiv({ cls: "micor-blank-text", text: "Could not load this page." });
    box.createDiv({ cls: "micor-error-note", text: String(err.message || err) });
    const retry = box.createEl("button", { cls: "micor-connect-btn", text: "Try again" });
    retry.addEventListener("click", () => this.render());
  }
  /* Fetch a page tool with cache; 'pending' when the server has not
   * shipped the tool yet. */
  async fetchTool(toolName, args) {
    if (!this.pageCache) this.pageCache = /* @__PURE__ */ new Map();
    if (this.pageCache.has(toolName)) return this.pageCache.get(toolName);
    try {
      const payload = await this.plugin.mcpCall(toolName, args || {});
      this.pageCache.set(toolName, payload);
      return payload;
    } catch (e) {
      if (/unknown tool|not found|unrecognized|-32601/i.test(String(e.message))) return { pending: true };
      throw e;
    }
  }
  /* -------------------------------------------------------------- home -- */
  /* The Home. Stale but drawn beats a blank: the last data renders at once and the fresh data replaces it in place. */
  async renderHome(page) {
    const head = this.pageHead(page, DAYS[(/* @__PURE__ */ new Date()).getDay()], "Find your way back to clear");
    const upSlot = head.createDiv({ cls: "micor-pagehead-actions" });
    const body = page.createDiv({ cls: "micor-home" });
    const draw = (data) => {
      body.empty();
      upSlot.empty();
      this.renderHomeBody(body, upSlot, data);
    };
    if (this.plugin.lastHome) {
      draw(this.plugin.lastHome);
      this.plugin.fetchHomeData().then((data) => {
        this.plugin.lastHome = data;
        if (body.isConnected && (this.page || "home") === "home") draw(data);
      }).catch(() => {
      });
      return;
    }
    this.homeSkeleton(body);
    try {
      const data = await this.plugin.fetchHomeData();
      this.plugin.lastHome = data;
      draw(data);
    } catch (e) {
      body.empty();
      this.renderPageError(body, e);
    }
  }
  /* The shape of the Home while it loads: three library cards and six place cards, still. */
  homeSkeleton(body) {
    const box = body.createDiv({ cls: "micor-home-skeleton", attr: { role: "status", "aria-live": "polite", "aria-label": "Loading" } });
    const lib = box.createDiv({ cls: "micor-grid micor-grid--three" });
    for (let i = 0; i < 3; i++) lib.createDiv({ cls: "micor-libcard is-skeleton" }).createDiv({ cls: "micor-libcard-media" });
    const cards = box.createDiv({ cls: "micor-grid micor-grid--places" });
    for (let i = 0; i < 6; i++) cards.createDiv({ cls: "micor-placecard is-skeleton" });
  }
  renderHomeBody(body, upSlot, data) {
    const model = homeModel(data);
    this.renderUpNext(upSlot, model.next);
    if (model.newest.length) {
      const sec = body.createEl("section", { cls: "micor-home-sect" });
      this.sectionHead(sec, "New from Tom and Paco", { label: "The library", url: BASE_URL + "/library" });
      const grid = sec.createDiv({ cls: "micor-grid micor-grid--three" });
      for (const item of model.newest) this.libraryCard(grid, item);
    }
    const road = body.createEl("section", { cls: "micor-home-sect" });
    this.sectionHead(road, "Your progress", { label: "The roadmap and your system" });
    const cards = road.createDiv({ cls: "micor-grid micor-grid--places" });
    for (const c of model.cards) this.placeCard(cards, c);
    const pair = body.createDiv({ cls: "micor-grid micor-grid--two" });
    const away = pair.createEl("section", { cls: "micor-home-sect" });
    this.sectionHead(away, "On app.myicor.com", { label: "Open", url: BASE_URL });
    const awayList = away.createDiv({ cls: "micor-list" });
    for (const e of model.elsewhere) this.row(awayList, { icon: e.icon, title: e.title, sub: e.sub, onClick: () => this.openLink(e.url) });
    const here = pair.createEl("section", { cls: "micor-home-sect" });
    this.sectionHead(here, "In this vault");
    this.renderVaultRows(here.createDiv({ cls: "micor-list" }));
    const foot = body.createDiv({ cls: "micor-home-foot" });
    foot.setText("Live from app.myicor.com · refreshed " + data.fetchedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }
  /* Where you left off, as one line (INKLINE .ik-upnext): the course first, its next lesson once get_lessons answers. */
  renderUpNext(slot, course) {
    if (!course) return;
    const line = slot.createEl("button", { cls: "micor-upnext" });
    line.createSpan({ cls: "micor-upnext-tag", text: "Up next" });
    const title = line.createSpan({ cls: "micor-upnext-title", text: course.name || "Your next lesson" });
    const sub = line.createSpan({ cls: "micor-upnext-sub" });
    (0, import_obsidian4.setIcon)(line.createSpan({ cls: "micor-upnext-icon" }), "arrow-right");
    let url = course.url;
    line.addEventListener("click", () => this.openLink(url));
    (async () => {
      let payload = this.lessonCache.get(course.id);
      if (!payload) {
        payload = await this.plugin.mcpCall("get_lessons", { course_id: course.id });
        this.lessonCache.set(course.id, payload);
        if (typeof this.plugin.rememberJourney === "function") void this.plugin.rememberJourney();
      }
      const next = (payload.lessons || []).find((l) => !l.completed);
      if (!next) return;
      title.setText(next.title || course.name);
      sub.setText(course.name || "");
      url = next.url || course.url;
    })().catch(() => {
    });
  }
  /* A library card (INKLINE .ik-mcard as the app's LibraryCard): the picture, the type, the title, who and when. */
  libraryCard(grid, item) {
    const card = grid.createEl("button", { cls: "micor-libcard" });
    const media = card.createDiv({ cls: "micor-libcard-media" });
    if (item.image_url) media.createEl("img", { attr: { src: item.image_url, loading: "lazy", decoding: "async", alt: "" } });
    const words = card.createDiv({ cls: "micor-libcard-words" });
    const kind = [String(item.type || "Resource")];
    if (item.duration_minutes) kind.push(item.duration_minutes + " min");
    words.createDiv({ cls: "micor-label", text: kind.join(" · ") });
    words.createDiv({ cls: "micor-libcard-title", text: item.title || "Untitled" });
    const meta = [item.author, shortDate(item.published_date)].filter(Boolean).join(" · ");
    if (meta) words.createDiv({ cls: "micor-libcard-sub", text: meta });
    if (item.url) card.addEventListener("click", () => this.openLink(item.url));
  }
  /* A place card (INKLINE .ik-placecard): a lit cover in the place's light, its mark, one line, the progress, Open. */
  placeCard(grid, c) {
    const card = grid.createEl("button", { cls: "micor-placecard", attr: { "data-place": c.place, "aria-label": c.label + ": " + c.line } });
    const mark = card.createSpan({ cls: "micor-placemark" });
    if (c.text || !PLACE_MARK_SVG[c.place]) {
      mark.setText("ICOR " + (c.text || c.label.replace(/^ICOR /, "")));
    } else {
      mark.setText("ICOR");
      mark.createEl("img", { attr: { src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(PLACE_MARK_SVG[c.place]), alt: "" } });
    }
    card.createEl("p", { cls: "micor-placecard-line", text: c.line });
    const meter = card.createSpan({ cls: "micor-placecard-meter" });
    if (c.frac != null) {
      const bar = meter.createSpan({ cls: "micor-meter" });
      bar.createSpan({ cls: "micor-meter-fill" }).style.setProperty("--micor-p", String(Math.max(0, Math.min(1, c.frac))));
      meter.createEl("small", { text: c.count });
    } else {
      meter.createEl("small", { text: c.note });
    }
    const foot = card.createSpan({ cls: "micor-placecard-foot" });
    const open = foot.createSpan({ cls: "micor-placecard-open", text: "Open" });
    (0, import_obsidian4.setIcon)(open.createSpan({ cls: "micor-placecard-arrow" }), "arrow-right");
    if (c.tag) foot.createSpan({ cls: "micor-chip micor-chip--place", text: c.tag });
    card.addEventListener("click", () => this.openLink(c.url));
  }
  /* A list row (INKLINE .ik-row): an icon, a title and a line, and at the end a chevron or the row's own button. */
  row(list, o) {
    const r = list.createDiv({ cls: "micor-row" + (o.onClick ? " is-clickable" : "") });
    if (o.onClick) {
      r.setAttribute("role", "button");
      r.setAttribute("tabindex", "0");
      r.addEventListener("click", o.onClick);
      r.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          o.onClick();
        }
      });
    }
    (0, import_obsidian4.setIcon)(r.createSpan({ cls: "micor-row-lead" + (o.ok ? " is-ok" : "") }), o.icon);
    const main = r.createSpan({ cls: "micor-row-main" });
    main.createSpan({ cls: "micor-row-title", text: o.title });
    const sub = main.createSpan({ cls: "micor-row-sub", text: o.sub || "" });
    const end = r.createSpan({ cls: "micor-row-end" });
    if (o.button) {
      const b = end.createEl("button", { cls: "micor-btn micor-btn-quiet", text: o.button.label });
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        o.button.onClick(b, sub);
      });
    } else if (o.onClick) {
      (0, import_obsidian4.setIcon)(end.createSpan({ cls: "micor-row-chevron" }), "chevron-right");
    }
    return r;
  }
  /* What Connect does in this vault: the reflections sync, Claude's connection, and the knowledge search. */
  async renderVaultRows(list) {
    const st = this.plugin.data.reflectionSync;
    let where = nameOf(FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER) || BUILTIN_FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER)) + "/" + REFLECTIONS_SUBDIR;
    try {
      where = this.plugin.reflectionsDir();
    } catch {
    }
    const syncSub = (s) => s ? s.totalLocal + " in " + where + " · last sync " + new Date(s.lastSyncAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "Your Growth Assignment reflections, as notes you own";
    this.row(list, {
      icon: "notebook-pen",
      ok: !!st,
      title: "Reflections",
      sub: syncSub(st),
      button: {
        label: st ? "Sync again" : "Sync",
        onClick: async (b, sub) => {
          b.setAttr("disabled", "true");
          b.setText("Syncing…");
          try {
            const r = await this.plugin.syncReflections((done, total) => b.setText(done + " of " + total));
            b.removeAttribute("disabled");
            b.setText("Sync again");
            sub.setText(syncSub(this.plugin.data.reflectionSync));
            new import_obsidian4.Notice("myICOR: " + r.lastCreated + " new reflection" + (r.lastCreated === 1 ? "" : "s") + " synced.");
          } catch (e) {
            b.removeAttribute("disabled");
            b.setText("Sync");
            new import_obsidian4.Notice("myICOR: sync failed: " + e.message);
          }
        }
      }
    });
    this.row(list, { icon: "search", title: "Search myICOR", sub: "Lessons, resources and answers, from here", onClick: () => this.setPage("search") });
    const wired = await this.plugin.isClaudeWired();
    this.row(list, {
      icon: "bot",
      ok: wired,
      title: "Your AI in this vault",
      sub: wired ? "Your AI here can search myICOR lessons, resources and recordings" : "Let your AI here search myICOR too",
      button: wired ? null : { label: "Connect", onClick: async () => {
        await this.plugin.wireClaude();
        this.render();
      } }
    });
  }
  /* ------------------------------------------------------------- search -- */
  renderSearch(parent, focus) {
    const wrap = parent.createDiv({ cls: "micor-search" });
    const line = wrap.createDiv({ cls: "micor-search-line" });
    (0, import_obsidian4.setIcon)(line.createDiv({ cls: "micor-search-icon" }), "search");
    const input = line.createEl("input", {
      cls: "micor-search-input",
      attr: { type: "text", placeholder: "Search myICOR: lessons, resources, founder answers…", spellcheck: "false" }
    });
    const clear = line.createEl("button", { cls: "micor-search-clear", attr: { "aria-label": "Clear search" } });
    (0, import_obsidian4.setIcon)(clear, "x");
    const results = wrap.createDiv({ cls: "micor-search-results" });
    clear.addEventListener("click", () => {
      input.value = "";
      results.empty();
      line.removeClass("has-value");
      input.focus();
    });
    const run = async () => {
      const query = input.value.trim();
      if (!query) {
        results.empty();
        return;
      }
      results.empty();
      this.skeletonRows(results, 2);
      try {
        const payload = await this.plugin.mcpCall("search_myicor", { query, k: 10 });
        const hits = payload.results || [];
        results.empty();
        if (!hits.length) {
          this.emptyState(results, "search", "Nothing found.", "try fewer, bigger words");
          return;
        }
        for (const hit of hits) {
          const row = results.createDiv({ cls: "micor-hit" + (hit.deep_link ? " is-clickable" : "") });
          const kicker = row.createDiv({ cls: "micor-hit-kicker" });
          kicker.createSpan({ text: String(hit.source_type || "result").toUpperCase() });
          if (hit.founder_authority) kicker.createSpan({ text: " · FOUNDER" });
          if (hit.date) kicker.createSpan({ text: " · " + kickerDate(hit.date) });
          row.createDiv({ cls: "micor-hit-title", text: hit.title || "Untitled" });
          if (hit.snippet && hit.snippet !== hit.title) row.createDiv({ cls: "micor-hit-snippet", text: hit.snippet });
          if (hit.deep_link) row.addEventListener("click", () => this.openLink(hit.deep_link));
        }
      } catch (e) {
        results.empty();
        results.createDiv({ cls: "micor-error-note", text: "Search failed: " + e.message });
      }
    };
    input.addEventListener("input", () => line.toggleClass("has-value", input.value.length > 0));
    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") run();
    });
    if (focus) window.setTimeout(() => input.focus(), 30);
  }
  /* ------------------------------------------------------------- latest -- */
  async renderLatestPage(body) {
    const sk = body.createDiv({ cls: "micor-grid micor-grid--three micor-grid--shelf", attr: { role: "status", "aria-live": "polite", "aria-label": "Loading" } });
    for (let i = 0; i < 6; i++) sk.createDiv({ cls: "micor-libcard is-skeleton" }).createDiv({ cls: "micor-libcard-media" });
    let payload;
    try {
      payload = await this.fetchTool("get_latest_resources", { limit: 18 });
    } catch (e) {
      body.empty();
      this.renderPageError(body, e);
      return;
    }
    body.empty();
    if (payload.pending) {
      this.renderPendingTool(body, "get_latest_resources", "newspaper", "/resources/all");
      return;
    }
    const items = payload.resources || [];
    if (!items.length) {
      this.emptyState(body, "newspaper", "Nothing here yet.", "fresh ink lands weekly");
      return;
    }
    const grid = body.createDiv({ cls: "micor-grid micor-grid--three micor-grid--shelf" });
    for (const item of items) this.libraryCard(grid, item);
  }
  /* ------------------------------------------------------ announcements -- */
  async renderBoardPage(body) {
    this.skeletonRows(body, 5);
    let payload;
    try {
      payload = await this.fetchTool("get_announcements", { limit: 12 });
    } catch (e) {
      body.empty();
      this.renderPageError(body, e);
      return;
    }
    body.empty();
    if (payload.pending) {
      this.renderPendingTool(body, "get_announcements", "megaphone", "/announcements");
      return;
    }
    const items = payload.announcements || [];
    if (!items.length) {
      this.emptyState(body, "megaphone", "Nothing on the board yet.", "announcements land here first");
      return;
    }
    const heroItem = items.find((a) => a.is_featured) || items[0];
    const rest = items.filter((a) => a !== heroItem);
    const hero = body.createDiv({ cls: "micor-billboard" });
    const content = hero.createDiv({ cls: "micor-billboard-content" });
    const kicker = content.createDiv({ cls: "micor-billboard-kicker" });
    kicker.createSpan({ text: heroItem.is_featured ? "FEATURED" : "LATEST" });
    if (heroItem.published_at) kicker.createSpan({ text: " · " + kickerDate(heroItem.published_at) });
    content.createEl("h2", { cls: "micor-billboard-title", text: heroItem.title || "Announcement" });
    if (heroItem.excerpt) content.createDiv({ cls: "micor-billboard-excerpt", text: heroItem.excerpt });
    const actions = content.createDiv({ cls: "micor-billboard-actions" });
    const cta = actions.createEl("button", { cls: "micor-billboard-cta", text: heroItem.cta_label || "Read more" });
    cta.addEventListener("click", () => this.openLink(heroItem.cta_url || heroItem.url));
    const hm = [];
    if (heroItem.like_count) hm.push("♥ " + heroItem.like_count);
    if (heroItem.reply_count) hm.push(heroItem.reply_count + " COMMENTS");
    if (hm.length) actions.createDiv({ cls: "micor-billboard-meta", text: hm.join(" · ") });
    const cover = hero.createDiv({ cls: "micor-billboard-cover" });
    if (heroItem.image_url) cover.createEl("img", { attr: { src: heroItem.image_url, loading: "lazy", alt: heroItem.title || "" } });
    else cover.createDiv({ cls: "micor-tile-fallback", text: "ANNOUNCEMENT" });
    const list = body.createDiv({ cls: "micor-ann-list" });
    for (const a of rest) {
      const row = list.createDiv({ cls: "micor-ann-row is-clickable" });
      const rb = row.createDiv({ cls: "micor-ann-body" });
      const k = rb.createDiv({ cls: "micor-hit-kicker" });
      if (a.is_featured) k.createSpan({ text: "FEATURED · " });
      k.createSpan({ text: "ANNOUNCEMENT" + (a.published_at ? " · " + kickerDate(a.published_at) : "") });
      rb.createDiv({ cls: "micor-hit-title", text: a.title || "Untitled" });
      const meta = rb.createDiv({ cls: "micor-ann-meta" });
      const parts = [];
      if (a.like_count) parts.push("♥ " + a.like_count);
      if (a.reply_count) parts.push(a.reply_count + " COMMENTS");
      meta.createSpan({ text: parts.join(" · ") });
      if (a.cta_label && a.cta_url) {
        const cl = meta.createEl("a", { cls: "micor-ann-cta", text: (parts.length ? " · " : "") + String(a.cta_label).toUpperCase() + " ↗", href: a.cta_url });
        cl.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          this.openLink(a.cta_url);
        });
      }
      if (a.image_url) {
        const th = row.createDiv({ cls: "micor-ann-thumb" });
        th.createEl("img", { attr: { src: a.image_url, loading: "lazy", alt: "" } });
      }
      if (a.url) row.addEventListener("click", () => this.openLink(a.url));
    }
  }
  renderPendingTool(body, toolName, icon, appPath) {
    const box = this.emptyState(body, icon, "This page fills in here once myICOR shares it with your vault. Until then, open it on app.myicor.com.", "it lights up on its own");
    const open = box.createEl("button", { cls: "micor-quiet-btn", text: "Open in myICOR for now" });
    open.addEventListener("click", () => this.openLink(BASE_URL + appPath));
  }
  /* ------------------------------------------------------ connect hero --- */
  renderConnectHero() {
    const hero = this.root.createDiv({ cls: "micor-hero" });
    const mark = hero.createDiv({ cls: "micor-hero-mark" });
    drawMark(mark, MARK_WEIGHT.large);
    hero.createEl("h1", { text: "myICOR", cls: "micor-hero-title" });
    hero.createDiv({ cls: "micor-hero-sub", text: "Connect this vault to your app.myicor.com account." });
    const points = hero.createDiv({ cls: "micor-hero-points" });
    for (const [icon, text] of [
      ["gauge", "Your ICOR Journey, courses, and Growth Assignment progress, live in the vault"],
      ["search", "Search lessons, resources and answers from Tom and Paco without leaving Obsidian"],
      ["bot", "Your AI in this vault can read your myICOR progress too"],
      ["lock", "You sign in once in your browser. Your key stays on this computer"]
    ]) {
      const row = points.createDiv({ cls: "micor-hero-point" });
      (0, import_obsidian4.setIcon)(row.createDiv({ cls: "micor-hero-point-icon" }), icon);
      row.createSpan({ text });
    }
    const btn = hero.createEl("button", { cls: "micor-connect-btn", attr: { "aria-keyshortcuts": "Enter" } });
    const label = (text, key) => {
      btn.empty();
      btn.createSpan({ text });
      if (key) btn.createSpan({ cls: "ik-key", text: "↵", attr: { "aria-hidden": "true" } });
    };
    label("Connect to myICOR", true);
    window.setTimeout(() => {
      if (btn.isConnected && typeof btn.focus === "function") btn.focus({ preventScroll: true });
    }, 0);
    const note = hero.createDiv({ cls: "micor-hero-note", text: "Your browser opens so you can sign in." });
    const fallback = hero.createDiv({ cls: "micor-auth-fallback" });
    btn.addEventListener("click", async () => {
      btn.setAttr("disabled", "true");
      label("Waiting for your browser…", false);
      note.setText("Sign in in the browser tab that just opened.");
      const fallbackTimer = window.setTimeout(() => {
        if (!this.plugin.lastAuthUrl || fallback.hasChildNodes()) return;
        fallback.createSpan({ text: "Browser did not open? " });
        const link = fallback.createEl("a", { text: "Open the sign-in page", href: this.plugin.lastAuthUrl });
        link.addEventListener("click", (ev) => {
          ev.preventDefault();
          if (this.plugin.lastAuthUrl) openInSystemBrowser(this.plugin.lastAuthUrl);
        });
        fallback.createSpan({ text: " · " });
        const copy = fallback.createEl("a", { text: "Copy the link", href: "#" });
        copy.addEventListener("click", async (ev) => {
          ev.preventDefault();
          if (this.plugin.lastAuthUrl) {
            await navigator.clipboard.writeText(this.plugin.lastAuthUrl);
            new import_obsidian4.Notice("myICOR: sign-in link copied. Paste it into any browser.");
          }
        });
      }, 2500);
      this.register(() => window.clearTimeout(fallbackTimer));
      try {
        await this.plugin.connect();
        await this.render();
      } catch (e) {
        btn.removeAttribute("disabled");
        label("Connect to myICOR", true);
        fallback.empty();
        note.setText("Could not connect: " + e.message);
        note.addClass("is-error");
      }
    });
  }
};

// src/views/room-view.js
var import_obsidian5 = require("obsidian");
var RoomDashboardView = class extends import_obsidian5.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.room = FOLDERS[0].path;
  }
  getViewType() {
    return ROOM_VIEW_TYPE;
  }
  getDisplayText() {
    const folder = folderFor(this.room);
    return folder ? folder.path.replace(/^\d+ /, "") : "Folder";
  }
  getIcon() {
    return "gauge";
  }
  getState() {
    return { room: this.room };
  }
  async setState(state, result) {
    const folder = state && state.room ? folderFor(state.room) : null;
    if (folder) this.room = folder.path;
    await super.setState(state, result);
    this.renderRoom();
  }
  async onOpen() {
    this.root = this.contentEl;
    this.root.addClass("micor-dash");
    this.renderRoom();
  }
  /* ------------------------------------------------------- vault access -- */
  files(sub) {
    const prefix = this.room + (sub ? "/" + sub : "") + "/";
    return this.plugin.app.vault.getFiles().filter((f) => f.path.startsWith(prefix));
  }
  notes(sub) {
    return this.files(sub).filter((f) => f.extension === "md" && f.name !== "README.md" && f.name !== "_template.md");
  }
  fm(file) {
    const c = this.plugin.app.metadataCache.getFileCache(file);
    return c && c.frontmatter || {};
  }
  daysAgo(ms) {
    return Math.floor((Date.now() - ms) / 864e5);
  }
  ageText(ms) {
    const d = this.daysAgo(ms);
    if (d <= 0) return "TODAY";
    if (d === 1) return "YESTERDAY";
    return d + " DAYS AGO";
  }
  openFile(file) {
    this.plugin.app.workspace.getLeaf(false).openFile(file);
  }
  /* ---------------------------------------------------------- rendering -- */
  renderRoom() {
    if (!this.root) return;
    this.root.empty();
    const folder = folderFor(this.room) || FOLDERS[0];
    const mast = this.root.createDiv({ cls: "micor-masthead" });
    mast.createDiv({ cls: "micor-masthead-kicker", text: folderKicker(folder) });
    const h1 = mast.createEl("h1", { cls: "micor-masthead-title", text: folder.title });
    const hand = h1.createSpan({ cls: "micor-masthead-hand", text: folder.hand });
    hand.setAttribute("aria-hidden", "true");
    strokeEl(mast, "micor-masthead-stroke");
    const body = this.root.createDiv({ cls: "micor-page" });
    this.renderStages(body, folder);
    const fn = {
      daily: () => this.renderDaily(body),
      inbox: () => this.renderInbox(body),
      inner: () => this.renderInner(body),
      outer: () => this.renderOuter(body),
      assets: () => this.renderAssets(body),
      journal: () => this.renderPlain(body, { what: "notes", empty: "your journal entries land here, by year and month" }),
      notes: () => this.renderPlain(body, { what: "notes", empty: "ideas, outlines, drafts and documents live here" }),
      contacts: () => this.renderPlain(body, { what: "notes", empty: "one note per person and per company" }),
      workbench: () => this.renderPlain(body, { what: "files", empty: "start a folder here for anything you are working on" }),
      ai: () => this.renderPlain(body, { what: "notes", empty: "your AI logs what it did here, one file a day" }),
      databases: () => this.renderPlain(body, { what: "files", empty: "Objects.base and data too large for notes live here" }),
      planner: () => this.renderPlain(body, { what: "notes", empty: "tasks from your task apps land here through ICOR Planner" })
    }[folder.key];
    if (fn) fn();
    else this.renderPlain(body, { what: "files", empty: "nothing here yet" });
    const footer = this.root.createDiv({ cls: "micor-footer" });
    footer.createSpan({ text: "COMPUTED LIVE FROM THE VAULT · " + (/* @__PURE__ */ new Date()).toLocaleTimeString() });
  }
  /* The folders by ICOR stage, in folder order: Input (00 Inbox, 01 Daily Notes,
   * 02 Journal), Control (03 My Life to 06 Sources, 10 Files, 11 Databases), Output (07 Planner, 08 Workbench),
   * then Refine (09 AI). The open
   * folder is marked; a folder this vault does not have is shown, dimmed,
   * and does nothing. A click opens that folder's dashboard in this view. */
  renderStages(body, current) {
    const vault = this.plugin.app.vault;
    const exists = (f) => vault && typeof vault.getAbstractFileByPath === "function" ? !!vault.getAbstractFileByPath(f.path) : true;
    const map = body.createDiv({ cls: "micor-stages", attr: { "aria-label": "Folders by ICOR stage" } });
    const schema = this.plugin.schema || null;
    const pal = paletteOf(schema);
    for (const stage of STAGES) {
      const row = map.createDiv({ cls: "micor-stage micor-stage-" + stage.key });
      if (pal[stage.key]) setVars(row, colourVars("--micor-stage", { key: stage.key, hex: pal[stage.key] }));
      row.createDiv({ cls: "micor-stage-label", text: stage.label });
      const list = row.createDiv({ cls: "micor-stage-folders" });
      const folders = FOLDERS.filter((f) => f.stage === stage.key).sort((a, b) => a.path.localeCompare(b.path));
      if (!folders.length) {
        list.createDiv({ cls: "micor-stage-about", text: stage.about });
        continue;
      }
      for (const f of folders) {
        const here = f === current;
        const present = exists(f);
        const chip = list.createEl("button", {
          cls: "micor-stage-folder" + (here ? " is-current" : "") + (present ? "" : " is-missing"),
          text: f.path
        });
        if (here) chip.setAttribute("aria-current", "page");
        const fc = folderColour(schema, nameOf(f));
        if (fc && fc.hex !== pal[stage.key]) setVars(chip, colourVars("--micor-stage", fc));
        if (!present) {
          chip.setAttribute("disabled", "true");
          chip.setAttribute("aria-label", f.path + ", not in this vault");
          continue;
        }
        chip.addEventListener("click", () => {
          if (this.room === f.path) return;
          this.room = f.path;
          this.renderRoom();
          const ws = this.plugin.app.workspace;
          if (ws && typeof ws.requestSaveLayout === "function") ws.requestSaveLayout();
        });
      }
    }
  }
  sect(body, kicker, bodyText) {
    const sec = body.createDiv({ cls: "micor-sect in" });
    sec.createSpan({ cls: "micor-sect-kicker", text: kicker });
    if (bodyText) sec.createDiv({ cls: "micor-sect-body", text: bodyText });
    return sec;
  }
  slabBand(body) {
    return body.createDiv({ cls: "micor-slabs micor-room-slabs" });
  }
  slab(band, value, small, label, marker) {
    const el = band.createDiv({ cls: "micor-slab" + (marker ? " is-marker" : "") });
    const b = el.createEl("b", { text: String(value) });
    if (small) b.createEl("small", { text: " " + small });
    el.createEl("span", { text: label });
  }
  fileRows(sec, files, opts) {
    const o = opts || {};
    if (!files.length) {
      sec.createDiv({ cls: "micor-hand-note", text: o.empty || "nothing here yet" });
      return;
    }
    const list = sec.createDiv({ cls: "micor-gap-list" });
    for (const f of files) {
      const row = list.createDiv({ cls: "micor-hit is-clickable micor-room-row" });
      const kicker = row.createDiv({ cls: "micor-hit-kicker" });
      const rel = f.path.slice(this.room.length + 1);
      const folder = rel.includes("/") ? rel.slice(0, rel.lastIndexOf("/")).toUpperCase() : null;
      const parts = [];
      if (o.kicker) parts.push(o.kicker(f));
      else {
        if (folder) parts.push(folder);
        parts.push(this.ageText(f.stat.mtime));
      }
      kicker.setText(parts.join(" · "));
      if (f.extension === "md") this.typeMark(row, f);
      row.createDiv({ cls: "micor-hit-title", text: o.title ? o.title(f) : f.basename });
      row.addEventListener("click", () => this.openFile(f));
    }
  }
  /* A row in its note's type colour (a dot before its kicker), from the schema. */
  typeMark(row, file) {
    const type = this.fm(file).type;
    const c = type ? typeColour(this.plugin.schema || null, String(type)) : null;
    if (!c) return;
    row.addClass("has-type");
    row.setAttribute("data-type", String(type));
    setVars(row, colourVars("--micor-type", c));
  }
  recent(files, n) {
    return [...files].sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, n || 6);
  }
  /* ----------------------------------------------------- 00 daily notes -- */
  renderDaily(body) {
    const notes = this.notes();
    const daily = notes.filter((f) => /^\d{4}-\d{2}-\d{2}$/.test(f.basename));
    const captures = notes.filter((f) => /^(\d{4}-\d{2}-\d{2}-\d{6}(-\d+)?|\d{12}( \d+)?( - .+)?|\d{14}(-\d+)?)$/.test(f.basename));
    const processed = notes.filter((f) => this.fm(f).processed === true);
    const unprocessed = notes.filter((f) => this.fm(f).processed !== true);
    const band = this.slabBand(body);
    this.slab(band, unprocessed.length, null, "waiting for processing", unprocessed.length > 0);
    this.slab(band, processed.length, null, "processed and stamped");
    this.slab(band, daily.length, null, "daily notes");
    this.slab(band, captures.length, null, "quick captures");
    const todo = this.sect(body, "NEEDS PROCESSING", unprocessed.length ? "Unprocessed thought is invisible thought. Carry each line on with Make this line an object, or, with ICOR Agents, ask Holista to process your day." : null);
    this.fileRows(todo, this.recent(unprocessed, 6), { empty: "everything is stamped — clean desk" });
    const latest = this.sect(body, "LATEST INK");
    this.fileRows(latest, this.recent(notes, 6), { empty: "no notes yet — open today’s daily note and write" });
  }
  /* ----------------------------------------------------------- 01 inbox -- */
  renderInbox(body) {
    const active = this.notes().filter((f) => !f.path.includes("/archive/"));
    const archived = this.notes().filter((f) => f.path.includes("/archive/"));
    const scanner = this.files("Scanner Inbox");
    const oldest = active.length ? Math.max(...active.map((f) => this.daysAgo(f.stat.ctime))) : 0;
    const band = this.slabBand(body);
    this.slab(band, active.length, null, "waiting in the inbox", active.length > 0);
    this.slab(band, archived.length, null, "processed and archived");
    this.slab(band, scanner.length, null, "in the scanner inbox");
    this.slab(band, active.length ? oldest : "—", active.length ? oldest === 1 ? "day" : "days" : null, "oldest waiting");
    const waiting = this.sect(body, "WAITING", active.length ? "The inbox empties. Give each item its place with Make this line an object, or, with ICOR Agents, ask Holista to process your inbox." : null);
    this.fileRows(waiting, this.recent(active, 8), { empty: "the inbox is empty — as it should be" });
    const arch = this.sect(body, "RECENTLY ARCHIVED");
    this.fileRows(arch, this.recent(archived, 5), { empty: "processed captures will land here" });
  }
  /* -------------------------------------------- 02 my life (inner world) -- */
  /** The folders the My Life dashboard reads. In the Workbench layout they are top folders of their own; in a vault
   *  from before it they sit inside the Inner World this view is bound to. */
  innerPaths() {
    if (/Inner World$/.test(this.room)) {
      const r = this.room;
      return { myLife: r + "/My Life", journal: r + "/Journal", contacts: r + "/Contacts", reflections: r + "/" + REFLECTIONS_SUBDIR };
    }
    const at = (key) => (FOLDERS.find((f) => f.key === key) || { path: "" }).path;
    let reflections = at("notes") + "/" + REFLECTIONS_SUBDIR;
    try {
      reflections = this.plugin.reflectionsDir();
    } catch {
    }
    return { myLife: this.room, journal: at("journal"), contacts: at("contacts"), reflections };
  }
  notesUnder(path) {
    const prefix = path + "/";
    return this.plugin.app.vault.getFiles().filter((f) => f.path.startsWith(prefix) && f.extension === "md" && f.name !== "README.md" && f.name !== "_template.md");
  }
  renderInner(body) {
    const at = this.innerPaths();
    const journal = this.notesUnder(at.journal);
    const now = /* @__PURE__ */ new Date();
    const monthPrefix = at.journal + "/" + now.getFullYear() + "/" + String(now.getMonth() + 1).padStart(2, "0") + "/";
    const thisMonth = journal.filter((f) => f.path.startsWith(monthPrefix));
    const typeFolder = (type, fallback) => {
      const s = this.plugin.schema, f = s && s.types ? IcorKit.folderIn(s, type) : null;
      return f && !/Inner World$/.test(this.room) ? f : fallback;
    };
    const goals = this.notesUnder(typeFolder("goal", at.myLife + "/Goals"));
    const achieved = goals.filter((f) => this.fm(f).status === "achieved");
    const projects = this.notesUnder(typeFolder("project", at.myLife + "/Projects"));
    const activeProjects = projects.filter((f) => this.fm(f).status === "active");
    const people = this.notesUnder(typeFolder("person", at.contacts + "/People"));
    const companies = this.notesUnder(typeFolder("company", at.contacts + "/Companies"));
    const reflections = this.notesUnder(at.reflections);
    const band = this.slabBand(body);
    this.slab(band, journal.length, null, "journal entries");
    this.slab(band, thisMonth.length, null, "entries this month", thisMonth.length > 0);
    this.slab(band, achieved.length, "/ " + goals.length, "goals achieved");
    this.slab(band, activeProjects.length, "/ " + projects.length, "projects active");
    this.slab(band, people.length + companies.length, null, "contacts");
    this.slab(band, reflections.length, null, "myicor reflections");
    const gsec = this.sect(body, "GOALS");
    if (!goals.length) {
      gsec.createDiv({ cls: "micor-hand-note", text: "no goals yet — every project needs one" });
    } else {
      const list = gsec.createDiv({ cls: "micor-gap-list" });
      for (const g of goals) {
        const done = this.fm(g).status === "achieved";
        const row = list.createDiv({ cls: "micor-hit is-clickable micor-room-row" });
        this.typeMark(row, g);
        const k = row.createDiv({ cls: "micor-hit-kicker" });
        k.createSpan({ cls: done ? "micor-kicker-ok" : "", text: done ? "ACHIEVED" : "NOT ACHIEVED" });
        const linked = projects.filter((f) => {
          const goal = this.fm(f).goal;
          return goal && String(goal).includes(g.basename);
        });
        if (linked.length) k.createSpan({ text: " · " + linked.length + " PROJECT" + (linked.length === 1 ? "" : "S") });
        row.createDiv({ cls: "micor-hit-title", text: g.basename });
        row.addEventListener("click", () => this.openFile(g));
      }
    }
    const psec = this.sect(body, "ACTIVE PROJECTS");
    this.fileRows(psec, activeProjects, {
      empty: "no active projects",
      kicker: (f) => {
        const m = this.fm(f);
        const parts = ["ACTIVE"];
        if (m.start_date) parts.push("SINCE " + kickerDate(m.start_date));
        return parts.join(" · ");
      }
    });
    const latest = this.sect(body, "LATEST INK");
    this.fileRows(latest, this.recent(this.notes(), 6));
  }
  /* ---------------------------------------------------------- 04 assets -- */
  renderAssets(body) {
    const images = this.files("Images");
    const audio = this.files("Audio");
    const docs = this.files("Documents");
    const allFiles = this.files().filter((f) => f.name !== "README.md");
    const totalBytes = allFiles.reduce((a, f) => a + (f.stat.size || 0), 0);
    const mb = totalBytes / 1048576;
    const sizeText = mb >= 1024 ? (mb / 1024).toFixed(1) : mb >= 10 ? Math.round(mb) : mb.toFixed(1);
    const band = this.slabBand(body);
    this.slab(band, images.length, null, "images");
    this.slab(band, audio.length, null, "audio files");
    this.slab(band, docs.length, null, "documents");
    this.slab(band, sizeText, mb >= 1024 ? "GB" : "MB", "on the shelves");
    const latest = this.sect(body, "LATEST ARRIVALS");
    this.fileRows(latest, this.recent(allFiles, 8), {
      empty: "attachments land here automatically",
      kicker: (f) => {
        const rel = f.path.slice(this.room.length + 1);
        const folder = rel.includes("/") ? rel.slice(0, rel.indexOf("/")).toUpperCase() : "ASSETS";
        const kb = (f.stat.size || 0) / 1024;
        const size = kb >= 1024 ? (kb / 1024).toFixed(1) + " MB" : Math.max(1, Math.round(kb)) + " KB";
        return folder + " · " + size + " · " + this.ageText(f.stat.mtime);
      },
      title: (f) => f.name
    });
    const largest = this.sect(body, "HEAVIEST FILES");
    const big = [...allFiles].sort((a, b) => (b.stat.size || 0) - (a.stat.size || 0)).slice(0, 5);
    this.fileRows(largest, big, {
      empty: "nothing heavy yet",
      kicker: (f) => {
        const kb = (f.stat.size || 0) / 1024;
        return kb >= 1024 ? (kb / 1024).toFixed(1) + " MB" : Math.max(1, Math.round(kb)) + " KB";
      },
      title: (f) => f.name
    });
  }
  /* ------------------------------------------ 05 databases · 06 planner -- */
  /* A plain list for the folders other tools fill: the Databases (bases and
   * row-shaped data, no notes) and the Planner (tasks synced by ICOR for
   * Life - Planner). Counts and the latest changes, nothing to judge. */
  renderPlain(body, opts) {
    const o = opts || {};
    const all = o.what === "notes" ? this.notes() : this.files().filter((f) => f.name !== "README.md");
    const week = all.filter((f) => this.daysAgo(f.stat.mtime) < 7);
    const band = this.slabBand(body);
    this.slab(band, all.length, null, o.what === "notes" ? "notes" : "files");
    this.slab(band, week.length, null, "changed this week");
    const latest = this.sect(body, "LATEST CHANGES");
    this.fileRows(latest, this.recent(all, 8), { empty: o.empty, title: o.what === "notes" ? null : (f) => f.name });
  }
  /* ----------------------------------------------------- 03 outer world -- */
  /* One note per thing someone else made (`type: source`), from the Web
   * Clipper, Readwise or by hand. The fields are the vault schema's:
   * source_type, author, consumed, captured, and the links that give a
   * source its place (projects, key_elements, topics). */
  renderOuter(body) {
    const notes = this.notes();
    const sources = notes.filter((f) => this.fm(f).type === "source");
    const unread = sources.filter((f) => outerUnread(this.fm(f)));
    const unlinked = sources.filter((f) => !outerLinked(this.fm(f)));
    const now = /* @__PURE__ */ new Date();
    const thisMonth = sources.filter((f) => {
      const c = this.fm(f).captured;
      const d = c ? new Date(String(c)) : new Date(f.stat.ctime || f.stat.mtime);
      return !isNaN(d) && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    });
    const kicker = (f) => {
      const m = this.fm(f);
      const parts = [String(m.source_type || "source").toUpperCase()];
      if (m.author) parts.push(String(m.author).replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").toUpperCase());
      parts.push(this.ageText(f.stat.mtime));
      return parts.join(" · ");
    };
    const band = this.slabBand(body);
    this.slab(band, sources.length, null, "sources");
    this.slab(band, unread.length, null, "in the reading queue", unread.length > 0);
    this.slab(band, thisMonth.length, null, "captured this month");
    this.slab(band, sources.length - unlinked.length, "/ " + sources.length, "linked to what they serve");
    const qsec = this.sect(body, "THE READING QUEUE");
    this.fileRows(qsec, this.recent(unread, 8), { empty: "nothing waiting to be read", kicker });
    const usec = this.sect(body, "NOT CONNECTED YET", unlinked.length ? "A source earns its place by linking to a project, a Key Element or a topic." : null);
    this.fileRows(usec, this.recent(unlinked, 5), { empty: "every source links to what it serves", kicker });
    const latest = this.sect(body, "LATEST ARRIVALS");
    this.fileRows(latest, this.recent(sources.length ? sources : notes, 6), {
      empty: "clips from the Web Clipper and highlights from Readwise land here",
      kicker
    });
  }
};

// src/plugin.js
var BREAKING_CHANGES = [];
var MyicorConnectPlugin = class extends import_obsidian6.Plugin {
  async onload() {
    this.guard = IcorKit.updateGuard(this, { changes: BREAKING_CHANGES, views: [VIEW_TYPE, ROOM_VIEW_TYPE] });
    await this.guard.check();
    this.instanceId = Math.floor(performance.now());
    this.data = Object.assign(
      { clientId: null, tokens: null, secretsBackend: null, envFilePath: DEFAULT_ENV_FILE_PATH },
      await this.loadData() || {}
    );
    this.tokens = null;
    this.authInFlight = null;
    this.lessonCache = /* @__PURE__ */ new Map();
    await this.initSecrets();
    this.addSettingTab(new MyicorConnectSettingTab(this.app, this));
    IcorKit.onKeyStoreChange(this.app, this, (ks) => this.adoptKeyStore(ks).catch((e) => console.error("ICOR Connect: the keys could not follow the new place", e)));
    this.registerView(VIEW_TYPE, (leaf) => new DashboardView(leaf, this));
    this.registerView(ROOM_VIEW_TYPE, (leaf) => new RoomDashboardView(leaf, this));
    this.api = Object.freeze({
      version: CONNECT_API_VERSION,
      journey: () => this.journey(),
      open: (opts) => this.apiOpen(opts),
      /* 1.5.0 (ICOR-67): the myICOR row in ICOR Interface's App navigation (the nav contract, ICOR kit 1.5.0). */
      navItem: () => this.navItem()
    });
    this.addCommand({
      id: "open-dashboard",
      name: "Open myICOR dashboard",
      callback: () => this.activateDashboard()
    });
    this.addRibbonIcon("gauge", "Open myICOR dashboard", () => this.activateDashboard());
    this.addCommand({
      id: "connect",
      name: "Connect to myICOR",
      callback: () => this.connect().catch((e) => new import_obsidian6.Notice("myICOR: " + e.message))
    });
    this.addCommand({
      id: "sync-reflections",
      name: "Sync myICOR reflections into your notes",
      callback: async () => {
        try {
          const r = await this.syncReflections();
          new import_obsidian6.Notice("myICOR: " + r.lastCreated + " new reflection" + (r.lastCreated === 1 ? "" : "s") + " synced.");
        } catch (e) {
          new import_obsidian6.Notice("myICOR: sync failed: " + e.message);
        }
      }
    });
    this.schema = null;
    this.kit = IcorKit.kitFor(this.app, this);
    const applySchema = (first) => {
      try {
        this.schema = this.vaultSchema();
        applySchemaFolders(this.schema, this.kit.dailyFolder());
        applySchemaStages(this.schema);
        this.resolveFolders(first === true);
        this.attachRoomButtons();
        for (const leaf of this.app.workspace.getLeavesOfType(ROOM_VIEW_TYPE)) {
          if (leaf.view && typeof leaf.view.renderRoom === "function") leaf.view.renderRoom();
        }
      } catch (e) {
        console.error("ICOR Connect: the schema's colours could not be applied", e);
      }
    };
    this.app.workspace.onLayoutReady(() => {
      this.kit.load(true).then(() => {
        applySchema(true);
        this.register(this.kit.onChange(() => applySchema(false)));
      }).catch((e) => console.error("ICOR Connect: the schema could not be read", e));
    });
    this.app.workspace.onLayoutReady(() => IcorKit.nameSleepingTabs(this.app, { [VIEW_TYPE]: { title: "myICOR", icon: "infinity" }, [ROOM_VIEW_TYPE]: { title: "Folder", icon: "gauge" } }));
    this.app.workspace.onLayoutReady(() => {
      this.resolveFolders(false);
      this.sweepRetiredRail();
      this.attachExplorerButton();
      this.attachBanner();
      this.attachRoomButtons();
      const explorer = document.querySelector('.workspace-leaf-content[data-type="file-explorer"]');
      if (explorer && !this.roomObserver) {
        this.roomObserver = new MutationObserver(() => {
          window.clearTimeout(this.roomObserverTimer);
          this.roomObserverTimer = window.setTimeout(() => this.attachRoomButtons(), 250);
        });
        this.roomObserver.observe(explorer, { childList: true, subtree: true });
      }
    });
    this.registerEvent(this.app.workspace.on("layout-change", () => {
      this.attachExplorerButton();
      this.attachBanner();
    }));
  }
  onunload() {
    if (this.explorerButtonEl) this.explorerButtonEl.remove();
    if (this.bannerEl) this.bannerEl.remove();
    if (this.roomObserver) this.roomObserver.disconnect();
    for (const el of document.querySelectorAll(".micor-room-btn, .micor-top-btn, .micor-unique-note, .micor-daily-note, .micor-new-canvas, .micor-graph-view, .micor-banner, .micor-toolbar-extra")) el.remove();
    this.sweepRetiredRail();
    this.closeAuthServer();
  }
  /* THE RETIRED LEFT-RAIL NODES.
   *
   * The rail grouped Obsidian's ribbon actions into two containers behind a
   * fold. It is gone: the ribbon is hidden again and every entry point it
   * carried is back on a surface the user can see. Nothing in this build
   * creates these nodes, and an in-place upgrade from the rail build is the
   * only way they can exist - which is exactly why the sweep has to outlive
   * the code that made them, and why it runs at LOAD as well as at unload.
   * At unload alone it would only ever clean up after itself.
   *
   * The order is the whole rule. `.micor-rail-behind` holds OBSIDIAN'S OWN
   * ribbon actions, so its children go back into the host's container BEFORE
   * the container is removed. This sweep may never be the reason another
   * plugin's icon is missing. */
  sweepRetiredRail() {
    for (const behind of document.querySelectorAll(".micor-rail-behind")) {
      const host = behind.parentElement;
      if (!host) continue;
      for (const el of Array.from(behind.children)) host.appendChild(el);
    }
    for (const el of document.querySelectorAll(".micor-rail-fold, .micor-rail-behind, .micor-rail-vault, .micor-rail-mark")) el.remove();
    document.body.classList.remove("micor-rail");
    for (const row of document.querySelectorAll(".micor-tree-slot, .micor-can-collapse")) {
      row.classList.remove("micor-tree-slot", "micor-can-collapse");
    }
  }
  async saveSettings() {
    await this.saveData(this.secretsUnmoved ? this.data : persistableData(this.data));
  }
  /* --------------------------------------------------- where the keys live */
  /* What the setting says, defaulted; and what is actually in use here. */
  secretsBackendChoice() {
    return SECRETS_BACKENDS.includes(this.data.secretsBackend) ? this.data.secretsBackend : defaultSecretsBackend(this.app);
  }
  secretsBackend() {
    return effectiveSecretsBackend(this.secretsBackendChoice(), this.app);
  }
  /* The path in use: the setting when it passes the check, else the
     default. A stored value that fails the check never reaches the disk,
     and the old default reads as the new one (adoptEnvFilePath). */
  envFilePath() {
    return adoptEnvFilePath(this.data.envFilePath);
  }
  secretsBackendFor(name) {
    if (name === "secret-storage") return new KeychainBackend(this.app.secretStorage);
    return new EnvFileBackend(this.app.vault.adapter, this.envFilePath());
  }
  secretsStore() {
    return this.secretsBackendFor(this.secretsBackend());
  }
  /* Runs once per load, after loadData and before anything reads a token.
     Order matters: the choice is pinned first so the .gitignore guard knows
     which file to cover, the guard runs before the migration can write a
     token anywhere, and the in-memory tokens are read last, from the
     backend that is in use and nowhere else. */
  async initSecrets() {
    let changed = false;
    if (!SECRETS_BACKENDS.includes(this.data.secretsBackend)) {
      this.data.secretsBackend = defaultSecretsBackend(this.app);
      changed = true;
    }
    const envPath = adoptEnvFilePath(this.data.envFilePath);
    if (this.data.envFilePath !== envPath) {
      this.data.envFilePath = envPath;
      changed = true;
    }
    await this.ensureGitignore();
    let offerMove = false;
    if (this.secretsBackend() === "env-file" && this.data.envMoveOffered !== true) {
      let at = null;
      try {
        at = await this.secretsStore().locate();
      } catch {
        at = null;
      }
      if (at && at.onLegacy) {
        this.data.envMoveOffered = true;
        offerMove = true;
        changed = true;
      }
    }
    const plain = splitPlaintextTokens(this.data.tokens);
    this.secretsUnmoved = false;
    if (plain) {
      try {
        await this.secretsStore().write(plain.secrets);
        this.data.tokens = plain.meta;
        changed = true;
      } catch (e) {
        this.secretsUnmoved = true;
        new import_obsidian6.Notice("myICOR: could not move the keys into " + BACKEND_LABELS[this.secretsBackend()] + ". They stay in data.json until the next load.", 12e3);
      }
    }
    if (changed) await this.saveSettings();
    if (!this.secretsUnmoved) await this.followKeyStore();
    await this.loadTokens();
    if (offerMove) this.offerEnvFileMove();
  }
  /* ---- the env file's move out of the 2.x `06 AI Team` folder (0.17.0) ----
     Asked once at load, and on offer in the settings tab while the old
     file is the one in use. Every sentence names paths only. */
  offerEnvFileMove() {
    const text = "myICOR: your keys are still read from the old file at " + LEGACY_ENV_FILE_PATH + ". Their new place is " + DEFAULT_ENV_FILE_PATH + ".";
    if (typeof createFragment !== "function") {
      new import_obsidian6.Notice(text + " The ICOR Connect settings have a button to copy them there.", 3e4);
      return;
    }
    const frag = createFragment((f) => {
      f.createDiv({ text });
      const b = f.createEl("button", { text: "Copy them there" });
      b.addEventListener("click", () => {
        this.moveEnvFileFromLegacy();
      });
    });
    new import_obsidian6.Notice(frag, 3e4);
  }
  /* Copy the old file to the default place and read it from there. The old
     file stays; the Notice says where. */
  async moveEnvFileFromLegacy() {
    const store = this.secretsBackendFor("env-file");
    let r = "failed";
    try {
      r = await store.adoptLegacy();
    } catch {
      r = "failed";
    }
    if (r === "moved") {
      await this.ensureGitignore();
      await this.loadTokens();
      this.refreshExplorerDot();
      new import_obsidian6.Notice("myICOR: copied your keys file to " + store.path + " and reads it from there now. The old file is still at " + store.fallback + "; the ICOR Connect settings can put it in the trash once nothing else reads it.", 15e3);
    } else if (r === "already") new import_obsidian6.Notice("myICOR: " + store.path + " is already there and is the file in use.");
    else if (r === "none") new import_obsidian6.Notice("myICOR: there is no old keys file to copy.");
    else new import_obsidian6.Notice("myICOR: the keys file could not be copied to " + store.path + ". Nothing was removed; the old file is still in use.", 12e3);
    return r;
  }
  async trashLegacyEnvFile() {
    const store = this.secretsBackendFor("env-file");
    let gone = false;
    try {
      gone = await store.trashLegacy();
    } catch {
      gone = false;
    }
    new import_obsidian6.Notice(gone ? "myICOR: moved the old keys file at " + store.fallback + " to the trash." : "myICOR: the old keys file at " + store.fallback + " was not moved to the trash.");
    return gone;
  }
  /* this.tokens from the selected backend plus data.json's scope and expiry.
     No refresh token, no connection: an access token alone cannot renew. */
  async loadTokens() {
    const meta = this.data.tokens && typeof this.data.tokens === "object" ? this.data.tokens : {};
    let secrets = null;
    try {
      secrets = await this.secretsStore().read();
    } catch (e) {
      secrets = null;
    }
    if (!secrets || !secrets.refresh_token) {
      this.tokens = null;
      return;
    }
    this.tokens = {
      access_token: secrets.access_token || "",
      refresh_token: secrets.refresh_token,
      scope: meta.scope || OAUTH_SCOPE,
      expires_at: Number(meta.expires_at) || 0
    };
  }
  /* Persist the in-memory tokens: the two secrets to the backend, the rest
     to data.json. The only writer of a token after load. */
  async saveTokens() {
    const t = this.tokens;
    await this.secretsStore().write({
      access_token: t ? t.access_token : "",
      refresh_token: t ? t.refresh_token : ""
    });
    this.data.tokens = t ? { scope: t.scope, expires_at: t.expires_at } : null;
    if (t) delete this.data.signInExpired;
    await this.saveSettings();
  }
  /* A key pasted into the settings tab. The expiry is reset so the first
     call refreshes, which is also what proves a pasted refresh token. */
  async setSecretByHand(field, value) {
    const v = String(value == null ? "" : value).trim();
    if (!SECRET_FIELDS[field] || !v) return false;
    await this.secretsStore().write({ [field]: v });
    this.data.tokens = { scope: OAUTH_SCOPE, expires_at: 0 };
    await this.saveSettings();
    await this.loadTokens();
    this.refreshExplorerDot();
    return true;
  }
  /* Copy one key into `to`, then blank it where it came from. The copy
     lands first, so a refusal on either side never loses the key. */
  async moveSecret(field, to) {
    if (!SECRET_FIELDS[field] || !SECRETS_BACKENDS.includes(to)) return false;
    const from = to === "secret-storage" ? "env-file" : "secret-storage";
    const src = this.secretsBackendFor(from);
    const dst = this.secretsBackendFor(to);
    const v = (await src.read())[field];
    if (!v) return false;
    await dst.write({ [field]: v });
    await src.write({ [field]: "" });
    await this.loadTokens();
    this.refreshExplorerDot();
    return true;
  }
  /* For each key: in which places a value exists. Presence only. */
  async secretLocations() {
    const read = async (name) => {
      try {
        return await this.secretsBackendFor(name).read();
      } catch (e) {
        return null;
      }
    };
    const inStore = await read("secret-storage");
    const inEnv = await read("env-file");
    const plain = splitPlaintextTokens(this.data.tokens);
    const out = {};
    for (const f of SECRET_FIELD_NAMES) {
      out[f] = {
        "secret-storage": !!(inStore && inStore[f]),
        "env-file": !!(inEnv && inEnv[f]),
        "data-json": !!(plain && plain.secrets[f])
      };
    }
    return out;
  }
  /* ------------------------------------------- one place for keys (1.4.0) */
  /* The suite's choice (the ICOR kit), adopted when there is one. Connect's own setting is the fallback, so a vault
     without the suite file keeps what it had. */
  async followKeyStore() {
    let ks = null;
    try {
      ks = await IcorKit.readKeyStore(this.app, { where: this.secretsBackendChoice(), envFile: this.envFilePath() });
    } catch (e) {
      ks = null;
    }
    if (ks) await this.adoptKeyStore(ks);
  }
  /* Where keys are kept changed (here, in another ICOR plugin, or found on load): Connect keeps the choice in its own
     settings too, and moves its two keys to the new place, the copy first, so a refusal on either side never loses a
     key. A changed keys file alone moves nothing: Connect reads the file now named. True when something changed. */
  async adoptKeyStore(ks) {
    if (!ks || typeof ks !== "object") return false;
    const toWhere = effectiveSecretsBackend(SECRETS_BACKENDS.includes(ks.where) ? ks.where : this.secretsBackendChoice(), this.app);
    const envNext = typeof ks.envFile === "string" && ks.envFile.trim() ? normalizeEnvFilePath(ks.envFile) : { ok: false };
    const toEnv = envNext.ok ? envNext.path : this.envFilePath();
    const fromWhere = this.secretsBackend();
    const fromEnv = this.envFilePath();
    if (toWhere === fromWhere && toEnv === fromEnv) return false;
    if ((fromWhere === "secret-storage" || toWhere === "secret-storage") && !secretStorageUsable(this.app.secretStorage)) {
      new import_obsidian6.Notice("Connect cannot reach the chosen keychain here. No keys moved. Check your key settings.");
      return false;
    }
    const src = toWhere !== fromWhere ? this.secretsBackendFor(fromWhere) : null;
    let moving = null;
    if (src) {
      try {
        moving = await src.read();
      } catch (e) {
        moving = null;
      }
    }
    const before = { secretsBackend: this.data.secretsBackend, envFilePath: this.data.envFilePath };
    this.data.secretsBackend = toWhere;
    this.data.envFilePath = toEnv;
    await this.saveSettings();
    await this.ensureGitignore();
    const vals = {};
    for (const f of SECRET_FIELD_NAMES) if (moving && moving[f]) vals[f] = moving[f];
    if (Object.keys(vals).length) {
      try {
        await this.secretsStore().write(vals);
      } catch (e) {
        Object.assign(this.data, before);
        await this.saveSettings();
        new import_obsidian6.Notice("myICOR: could not move the keys into " + BACKEND_LABELS[toWhere] + ". They stay in " + BACKEND_LABELS[fromWhere] + ".", 12e3);
        await this.loadTokens();
        return false;
      }
      const blanks = {};
      for (const f of Object.keys(vals)) blanks[f] = "";
      try {
        await src.write(blanks);
      } catch (e) {
      }
    }
    await this.loadTokens();
    this.refreshExplorerDot();
    return true;
  }
  /* --------------------------------------------- who is connected (1.4.0) */
  /* The member's name, email and membership for "Connected as …", read once per session while connected and kept
     (the three words only) in the plugin's settings. Each call is optional: a myICOR that does not send them leaves
     "Connected to myICOR". */
  async loadAccount() {
    if (!this.isConnected()) return null;
    if (this.accountTried) return this.data.account || null;
    this.accountTried = true;
    const kept = this.data.account || null;
    const optional = (p) => p.then((v) => v, () => null);
    const [profile, journey] = await Promise.all([
      optional(this.mcpCall("get_user_profile")),
      this.lastHome && this.lastHome.journey ? Promise.resolve(this.lastHome.journey) : optional(this.mcpCall("get_my_journey"))
    ]);
    const fresh = accountFrom(profile, journey);
    if (!fresh) return kept;
    const a = kept ? { name: fresh.name || kept.name, email: fresh.email || kept.email, membership: fresh.membership || kept.membership } : fresh;
    this.data.account = a;
    try {
      await this.saveSettings();
    } catch (e) {
    }
    return a;
  }
  /* ---------------------------------------------------------------- views */
  async activateDashboard(page) {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    let leaf;
    if (existing.length > 0) {
      leaf = existing[0];
    } else {
      leaf = this.app.workspace.getLeaf(true);
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
    if (page && leaf.view && leaf.view.setPage) leaf.view.setPage(page);
  }
  /* ------------------------------------------------- folder tree button -- */
  /* THE FILE EXPLORER'S BUTTON ROW IS OBSIDIAN'S (0.18.4).
   * Nothing is written into `.nav-buttons-container`: no class, no button.
   * Up to 0.18.3 the row carried `micor-tree-slot` / `micor-can-collapse` so the
   * theme could show Collapse all only with two or more folders open; INKLINE
   * 1.9.0 dropped that rule and ICOR Interface 0.11.0 now decides whether the
   * row shows at all. The row is only read, to find Obsidian's own Collapse all
   * button for the command below.
   * ---------------------------------------------------------------- */
  /* THE BANNER, WHICH THE THEME ALREADY DRAWS.
   *
   * INKLINE paints the ICOR for Life banner over the folder tree as a
   * `::before` on `.nav-header`, and it looks right with no plugin at all.
   * What it cannot be is CLICKABLE: a theme is CSS, and CSS has no way to
   * make a pseudo-element navigate anywhere.
   *
   * So this injects the one thing only the DOM can provide - a real anchor -
   * and the theme takes it from there. The handover is the class name
   * `micor-banner` and nothing else: INKLINE styles `a.micor-banner` with the
   * same artwork at the same geometry, and stands its painted copy down with
   * `:has(a.micor-banner)`. THE ARTWORK IS NOT HERE. It lives once, in the
   * theme, and a copy in this plugin would be the copy that goes stale.
   *
   * Which means the honest failure mode is worth naming: with a theme that
   * does not know this class, the anchor renders as an empty 4:1 box. It is
   * created only when the header carries INKLINE's own painted banner, which
   * is how it tells that the theme on the other side of the handover is the
   * one holding up its end.
   *
   * Rebuild rather than early-return, for the reason attachExplorerButton
   * gives: an anchor left by an earlier instance keeps its old handler. */
  attachBanner() {
    const header = document.querySelector(
      '.workspace-leaf-content[data-type="file-explorer"] .nav-header'
    );
    if (!header) return;
    const stale = header.querySelector("a.micor-banner");
    if (stale) {
      if (stale.dataset.micorVersion === this.manifest.version && stale.dataset.micorInstance === String(this.instanceId)) return;
      stale.remove();
    }
    const painted = window.getComputedStyle(header, "::before");
    if (!painted || painted.backgroundImage === "none" || painted.content === "none") return;
    const link = header.createEl("a", { cls: "micor-banner" });
    header.prepend(link);
    link.dataset.micorVersion = this.manifest.version;
    link.dataset.micorInstance = String(this.instanceId);
    link.setAttribute("href", SITE_URL);
    link.setAttribute("aria-label", "ICOR for Life - myicor.com");
    link.setAttribute("rel", "noopener noreferrer");
    link.addEventListener("click", (evt) => {
      evt.preventDefault();
      window.open(SITE_URL, "_blank");
    });
    this.bannerEl = link;
  }
  attachExplorerButton() {
    const explorer = document.querySelector('.workspace-leaf-content[data-type="file-explorer"]');
    if (!explorer) return;
    if (IcorKit.appNavOpen && IcorKit.appNavOpen(this.app)) {
      const band = explorer.querySelector(".micor-explorer-footer");
      if (band) band.remove();
      if (this.explorerButtonEl === band) this.explorerButtonEl = null;
      return;
    }
    const stale = explorer.querySelector(".micor-explorer-footer");
    const wasOpen = stale ? stale.classList.contains("is-open") : false;
    if (stale) {
      if (stale.dataset.micorVersion === this.manifest.version && stale.dataset.micorInstance === String(this.instanceId)) return;
      stale.remove();
    }
    const footer = explorer.createDiv({ cls: "micor-explorer-footer" });
    footer.dataset.micorVersion = this.manifest.version;
    footer.dataset.micorInstance = String(this.instanceId);
    if (wasOpen) footer.classList.add("is-open");
    const nav = footer.createDiv({ cls: "micor-nav" });
    const navInner = nav.createDiv({ cls: "micor-nav-inner" });
    for (const page of PAGES) {
      const item = navInner.createDiv({ cls: "micor-nav-item" });
      (0, import_obsidian6.setIcon)(item.createDiv({ cls: "micor-nav-icon" }), page.icon);
      item.createSpan({ text: page.label });
      item.addEventListener("click", () => {
        footer.classList.remove("is-open");
        this.activateDashboard(page.key);
      });
    }
    const btn = footer.createDiv({ cls: "micor-explorer-button" });
    const mark = btn.createDiv({ cls: "micor-explorer-mark" });
    drawMark(mark);
    btn.createSpan({ cls: "micor-explorer-label", text: "myICOR" });
    const chevron = btn.createDiv({ cls: "micor-explorer-chevron" });
    (0, import_obsidian6.setIcon)(chevron, "chevron-up");
    const status = btn.createDiv({ cls: "micor-explorer-dot" });
    this.paintExplorerDot(status, btn);
    btn.addEventListener("click", () => {
      if (!this.isConnected()) {
        this.activateDashboard();
        return;
      }
      const open = footer.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
    this.explorerButtonEl = footer;
  }
  /* The settings gear lives alone in the right sidebar's top row now
   * (the left header stays stock - injecting there raced Obsidian's own
   * sidebar toggle and shuffled the order on collapse/reopen). This row
   * used to also carry a terminal shortcut wired to the retired
   * third-party Terminal plugin; the terminal is ICOR Terminal
   * now, launched from its own icon in the ribbon on the left, so this
   * method does not touch it any more. */
  attachTopButtons() {
    const right = document.querySelector(".workspace-split.mod-right-split .workspace-tab-header-container");
    if (!right || right.querySelector(".micor-top-settings")) return;
    const gear = createDiv({ cls: "clickable-icon micor-top-btn micor-top-settings", attr: { "aria-label": "Settings" } });
    (0, import_obsidian6.setIcon)(gear, "settings");
    gear.addEventListener("click", () => this.app.setting.open());
    right.appendChild(gear);
  }
  /* Bind every folder to the one the vault ACTUALLY has, by full name (the
   * 3.0 name first, then an older vault's), and say so out loud when one is
   * missing.
   *
   * The failure this closes is not a crash, it is a shrug: a `data-path`
   * selector that matches nothing throws nothing, so a missing folder lost its
   * dashboard button without a single line in the console, and the plugin
   * just quietly did less. Said once, at load, and never again. */
  resolveFolders(report = true) {
    const missing = [];
    for (const folder of FOLDERS) {
      const found = findFolder(this.app.vault, folder);
      folder.path = found || nameOf(folder);
      if (!found && !folder.optional) missing.push(nameOf(folder));
    }
    if (!report) return;
    if (missing.length === FOLDERS.filter((f) => !f.optional).length) return;
    if (missing.length === 0) return;
    const message = "ICOR Connect: this vault has no " + missing.join(", ") + " folder" + (missing.length === 1 ? ". Its dashboard and folder button are" : "s. Their dashboards and folder buttons are") + " unavailable until the folder" + (missing.length === 1 ? " is" : "s are") + " there.";
    console.warn(message);
    new import_obsidian6.Notice(message, 12e3);
  }
  /** Where synced reflections land: 04 Notes/ICOR Journey Notes, or inside the Inner World a vault from before the
   *  Workbench layout still has. */
  reflectionsDir() {
    const notes = FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER) || BUILTIN_FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER);
    const base = findFolder(this.app.vault, notes);
    if (base) return base + "/" + REFLECTIONS_SUBDIR;
    const innerEntry = FOLDERS.find((f) => f.key === "inner");
    const inner = innerEntry ? findFolder(this.app.vault, innerEntry) : null;
    if (inner && /Inner World$/.test(inner)) return inner + "/" + REFLECTIONS_SUBDIR;
    throw new Error("this vault has no " + nameOf(notes) + " folder, so there is nowhere to sync reflections into");
  }
  /** The vault's own schema, through the kit; null in a vault without one (or with one that is not a schema), where
   *  the built-in rooms and the stylesheet's colours stand in. */
  vaultSchema() {
    const kit = this.kit || IcorKit.kitFor(this.app);
    return kit.source() === "built in" ? null : kit.schema();
  }
  attachRoomButtons() {
    this.attachTopButtons();
    for (const folder of FOLDERS) {
      const title = document.querySelector('.nav-folder-title[data-path="' + folder.path + '"]');
      if (!title || title.querySelector(".micor-room-btn")) continue;
      const btn = title.createDiv({ cls: "micor-room-btn", attr: { "aria-label": folder.path + " dashboard" } });
      (0, import_obsidian6.setIcon)(btn, "gauge");
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        this.openRoomDashboard(folder.path);
      });
    }
  }
  async openRoomDashboard(roomPath) {
    const existing = this.app.workspace.getLeavesOfType(ROOM_VIEW_TYPE);
    const leaf = existing.length ? existing[0] : this.app.workspace.getLeaf(true);
    await leaf.setViewState({ type: ROOM_VIEW_TYPE, active: true, state: { room: roomPath } });
    this.app.workspace.revealLeaf(leaf);
  }
  refreshExplorerDot() {
    try {
      IcorKit.navChanged(this.app, "icor-for-life-connect");
    } catch (e) {
    }
    try {
      const dot = document.querySelector(".micor-explorer-dot");
      if (dot) this.paintExplorerDot(dot, document.querySelector(".micor-explorer-button"));
    } catch (e) {
    }
  }
  /* The myICOR row in ICOR Interface's App navigation (1.5.0, ICOR-67): the same state as the band's dot, in words
     ("Synced 2 min ago", "Connect", "Sign in again"), and signed in, the dashboard's four pages under it. */
  navItem() {
    return navItemFor({
      state: explorerDotState(this.isConnected(), !!(this.data && this.data.signInExpired)),
      checking: !!this.authInFlight,
      syncing: !!this.syncInFlight,
      lastSyncAt: this.data && this.data.reflectionSync ? this.data.reflectionSync.lastSyncAt : null,
      open: (page) => this.activateDashboard(page)
    });
  }
  /* One state on the dot (explorerDotState), and the row's name says it in words for a screen reader and a hover. */
  paintExplorerDot(dot, btn) {
    const state = explorerDotState(this.isConnected(), !!(this.data && this.data.signInExpired));
    dot.toggleClass("is-connected", state === "connected");
    dot.toggleClass("is-expired", state === "expired");
    if (btn) {
      const label = state === "expired" ? "myICOR: sign-in expired, connect again" : "myICOR";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }
  /* ------------------------------------------------------------- oauth --- */
  isConnected() {
    return !!(this.tokens && this.tokens.refresh_token);
  }
  /** api.journey(): the member's journey from what Connect already holds: the Home's data of this session, else the
   *  summary kept from the last one. Never a call to myICOR; all null but signedIn when signed out. */
  journey() {
    const signedIn = this.isConnected();
    if (!signedIn) return journeyModel(null, false);
    if (this.lastHome) return journeyModel(this.lastHome, true, (id) => this.lessonCache.get(id) || null);
    const kept = this.data && this.data.journey;
    if (!kept || typeof kept !== "object") return journeyModel(null, true);
    return {
      signedIn: true,
      stage: JOURNEY_STAGES.includes(kept.stage) ? kept.stage : null,
      currentLesson: kept.currentLesson && kept.currentLesson.title ? { title: String(kept.currentLesson.title), url: kept.currentLesson.url ? String(kept.currentLesson.url) : null } : null,
      growthAssignment: kept.growthAssignment && kept.growthAssignment.title ? { title: String(kept.growthAssignment.title), done: !!kept.growthAssignment.done } : null
    };
  }
  /** Keeps the journey summary in the plugin's settings when it changed, so api.journey() has it after a restart
   *  before the dashboard is opened. Only the words and links shown; no token, nothing else from the account. */
  async rememberJourney() {
    if (!this.isConnected() || !this.lastHome) return;
    const m = journeyModel(this.lastHome, true, (id) => this.lessonCache.get(id) || null);
    const keep = { stage: m.stage, currentLesson: m.currentLesson, growthAssignment: m.growthAssignment };
    if (JSON.stringify(keep) === JSON.stringify(this.data.journey || null)) return;
    this.data.journey = keep;
    try {
      await this.saveSettings();
    } catch (e) {
      console.error("ICOR Connect: the journey could not be kept", e);
    }
  }
  /** api.open(opts?): opens the myICOR dashboard, on a page when one is named ('home', 'search', 'latest',
   *  'announcements'; a string or { page }). */
  async apiOpen(opts) {
    const page = typeof opts === "string" ? opts : opts && typeof opts === "object" ? opts.page : null;
    await this.activateDashboard(page && PAGES.some((p) => p.key === (PAGE_ALIASES[page] || page)) ? page : void 0);
  }
  closeAuthServer() {
    if (this.authServer) {
      try {
        this.authServer.close();
      } catch (e) {
      }
      this.authServer = null;
    }
    if (this.authTimer) {
      window.clearTimeout(this.authTimer);
      this.authTimer = null;
    }
  }
  /* Full connect flow: loopback server -> dynamic registration -> browser
   * consent -> code exchange -> persist tokens -> wire Claude. */
  async connect() {
    if (this.authInFlight) return this.authInFlight;
    this.authInFlight = this.doConnect().finally(() => {
      this.authInFlight = null;
      this.lastAuthUrl = null;
      this.closeAuthServer();
    });
    return this.authInFlight;
  }
  /* Connecting off the desktop app: one Notice that names the way out, then the error doConnect rejects with. */
  refuseConnectOffDesktop() {
    new import_obsidian6.Notice(
      this.secretsBackend() === "env-file" ? "Connecting needs the desktop app once. With the env file as the backend the connection follows the vault when your sync carries hidden files (iCloud Drive and Dropbox do; Obsidian Sync skips files whose name starts with a dot). With Obsidian Sync, paste the refresh token into the settings tab on this device." : "Connecting needs the desktop app, and with Obsidian's keychain as the backend the connection stays on the device where you connect. Switch to the env file in the settings to share one connection through the vault.",
      12e3
    );
    throw new Error("connecting requires the desktop app");
  }
  async doConnect() {
    if (!import_obsidian6.Platform.isDesktop) return this.refuseConnectOffDesktop();
    if (!import_obsidian6.Platform.isDesktopApp) return this.refuseConnectOffDesktop();
    const http = require("http");
    const pkce = await makePkce();
    const codePromise = new Promise((resolve, reject) => {
      this.authServer = http.createServer((req, res) => {
        const url = new URL(req.url, "http://127.0.0.1");
        if (url.pathname !== "/callback") {
          res.writeHead(404).end();
          return;
        }
        const err = url.searchParams.get("error");
        const code2 = url.searchParams.get("code");
        const state = url.searchParams.get("state");
        const ok = !err && code2 && state === pkce.state;
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(callbackHtml(!!ok, err || (state !== pkce.state ? "state mismatch" : "")));
        if (ok) resolve(code2);
        else reject(new Error(err === "access_denied" ? "access was denied in the browser" : err || "state mismatch"));
      });
      this.authServer.on("error", reject);
      this.authTimer = window.setTimeout(
        () => reject(new Error("timed out waiting for the browser login (5 minutes)")),
        AUTH_TIMEOUT_MS
      );
    });
    await new Promise((resolve, reject) => {
      this.authServer.listen(0, "127.0.0.1", resolve);
      this.authServer.on("error", reject);
    });
    const port = this.authServer.address().port;
    const redirectUri = "http://127.0.0.1:" + port + "/callback";
    const reg = await (0, import_obsidian6.requestUrl)({
      url: REGISTER_URL,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_name: "ICOR for Life Scaffold (Obsidian)",
        redirect_uris: [redirectUri],
        grant_types: ["authorization_code", "refresh_token"],
        response_types: ["code"],
        token_endpoint_auth_method: "none"
      }),
      throw: false
    });
    if (reg.status !== 201 && reg.status !== 200) {
      throw new Error("myICOR did not answer just now (" + reg.status + "). Try again in a moment.");
    }
    this.data.clientId = reg.json.client_id;
    const authUrl = AUTHORIZE_URL + "?client_id=" + encodeURIComponent(this.data.clientId) + "&redirect_uri=" + encodeURIComponent(redirectUri) + "&response_type=code&code_challenge=" + encodeURIComponent(pkce.challenge) + "&code_challenge_method=S256&scope=" + encodeURIComponent(OAUTH_SCOPE) + "&state=" + encodeURIComponent(pkce.state);
    this.lastAuthUrl = authUrl;
    const opened = openInSystemBrowser(authUrl);
    new import_obsidian6.Notice(
      opened ? "myICOR: sign in in your browser…" : "myICOR: your browser did not open. Use the link under the Connect button.",
      8e3
    );
    const code = await codePromise;
    const tok = await (0, import_obsidian6.requestUrl)({
      url: TOKEN_URL,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "authorization_code",
        code,
        code_verifier: pkce.verifier,
        redirect_uri: redirectUri,
        client_id: this.data.clientId
      }),
      throw: false
    });
    if (tok.status !== 200 || !tok.json.access_token) {
      throw new Error("myICOR did not accept the sign-in (" + tok.status + "). Try again.");
    }
    this.storeTokens(tok.json);
    delete this.data.account;
    this.accountTried = false;
    const who = accountFrom(tok.json);
    if (who) this.data.account = who;
    await this.saveTokens();
    await this.wireClaude();
    this.refreshExplorerDot();
    new import_obsidian6.Notice("myICOR: connected.");
  }
  /* In memory only; saveTokens persists. */
  storeTokens(body) {
    this.tokens = {
      access_token: body.access_token,
      refresh_token: body.refresh_token,
      scope: body.scope || OAUTH_SCOPE,
      /* refresh one minute early so a call never rides an expiring token */
      expires_at: Date.now() + Math.max(60, (body.expires_in || 900) - 60) * 1e3
    };
  }
  /* One refresh at a time. The dashboard makes several calls at once; with an
   * expired access token each used to refresh with the same refresh token,
   * and the server rotates it, so all but the first were refused and the
   * member was signed out at random. Every caller now waits on the one
   * refresh in flight. */
  async ensureToken() {
    if (!this.tokens) throw new Error("not connected");
    if (this.tokens.access_token && Date.now() < this.tokens.expires_at) return this.tokens.access_token;
    if (!this.refreshing) {
      this.refreshing = this.refreshTokens().finally(() => {
        this.refreshing = null;
      });
    }
    return this.refreshing;
  }
  /* The connection is dropped only when the server says the refresh token is
   * no good (OAuth's invalid_grant, or a 400/401 with no reason). A busy
   * server, a rate limit or no network keeps it, and the call says to try
   * again: a passing hiccup must not sign anyone out. */
  async refreshTokens() {
    const sent = this.tokens.refresh_token;
    let resp;
    try {
      resp = await (0, import_obsidian6.requestUrl)({
        url: TOKEN_URL,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grant_type: "refresh_token", refresh_token: sent }),
        throw: false
      });
    } catch (e) {
      throw new Error("myICOR could not be reached. You are still connected; try again in a moment.");
    }
    let body = null;
    try {
      body = resp.json;
    } catch (e) {
      body = null;
    }
    if (resp.status === 200 && body && body.access_token) {
      if (!this.tokens || this.tokens.refresh_token !== sent) {
        if (!this.tokens) throw new Error("not connected");
        return this.tokens.access_token;
      }
      this.storeTokens(body);
      await this.saveTokens();
      return this.tokens.access_token;
    }
    const reason = body && typeof body.error === "string" ? body.error : "";
    const rejected = reason === "invalid_grant" || (resp.status === 400 || resp.status === 401) && !reason;
    if (rejected) {
      this.tokens = null;
      if (this.data) this.data.signInExpired = true;
      await this.saveTokens();
      this.refreshExplorerDot();
      throw new Error("session expired: connect to myICOR again");
    }
    throw new Error("myICOR did not answer just now (" + resp.status + "). You are still connected; try again in a moment.");
  }
  async disconnect() {
    this.tokens = null;
    if (this.data) delete this.data.signInExpired;
    this.lastHome = null;
    if (this.lessonCache) this.lessonCache.clear();
    if (this.data) delete this.data.journey;
    if (this.data) delete this.data.account;
    this.accountTried = false;
    await this.saveTokens();
    this.refreshExplorerDot();
    new import_obsidian6.Notice("myICOR: disconnected. Your account is untouched; this vault just forgot its keys.");
  }
  /* --------------------------------------------------------- mcp calls --- */
  /* One tool call: the parsed JSON answer. Tools that answer in prose (the Build outline) go through mcpText. */
  async mcpCall(toolName, args) {
    const { text, isError } = await this.mcpRaw(toolName, args);
    const parsed = JSON.parse(text);
    if (isError) throw new Error(parsed.message || parsed.error || "tool error");
    return parsed;
  }
  /* One tool call whose answer is text, not JSON (get_aynic_course: the ICOR Build outline). */
  async mcpText(toolName, args) {
    const { text, isError } = await this.mcpRaw(toolName, args);
    if (isError) throw new Error(String(text).slice(0, 200) || "tool error");
    return text;
  }
  async mcpRaw(toolName, args) {
    const token = await this.ensureToken();
    const resp = await (0, import_obsidian6.requestUrl)({
      url: MCP_URL,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: { name: toolName, arguments: args || {} }
      }),
      throw: false
    });
    if (resp.status === 401) throw new Error("session expired: connect to myICOR again");
    const body = resp.json;
    if (!body || body.error) {
      throw new Error(body && body.error && body.error.message || "myICOR did not answer just now (" + resp.status + "). Try again in a moment.");
    }
    const content = body.result && body.result.content && body.result.content[0];
    if (!content || content.type !== "text") throw new Error("myICOR sent an answer this version cannot read. Update ICOR Connect.");
    return { text: content.text, isError: !!body.result.isError };
  }
  /* The Home's data in one round of parallel calls. The courses are the page (no courses, no Home: the error says so);
     the journey, the library and the Build outline are each optional, so one tool that fails or is not there for this
     member costs its own piece only. */
  async fetchHomeData() {
    const optional = (p) => p.then((v) => v, () => null);
    const [courses, journey, latest, buildOutline] = await Promise.all([
      this.mcpCall("get_courses"),
      optional(this.mcpCall("get_my_journey")),
      optional(this.mcpCall("get_latest_resources", { limit: 30 })),
      optional(this.mcpText("get_aynic_course"))
    ]);
    const data = { courses, journey, latest, buildOutline, fetchedAt: /* @__PURE__ */ new Date() };
    this.lastHome = data;
    void this.rememberJourney();
    return data;
  }
  /* ------------------------------------------------- reflection sync ---- */
  /* Escape a string for a double-quoted YAML scalar, flattened to one line. */
  yamlString(v) {
    return '"' + String(v).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\s+/g, " ").trim() + '"';
  }
  reflectionSlug(question) {
    const base = String(question || "reflection").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 60).replace(/-+$/, "");
    return base || "reflection";
  }
  reflectionNote(refl, nowIso) {
    const when = refl.answered_at || refl.completed_at || refl.created_at || nowIso;
    const date = String(when).slice(0, 10);
    const lines = [
      "---",
      "type: icor-reflection",
      "created: " + nowIso.slice(0, 10),
      "myicor_id: " + refl.id,
      "category: " + this.yamlString(refl.question_category || "Uncategorized"),
      "reflected_at: " + date
    ];
    if (typeof refl.quality_score === "number" && refl.quality_score > 0) {
      lines.push("quality_score: " + refl.quality_score);
    }
    if (refl.is_pinned === true) lines.push("pinned: true");
    lines.push("synced_at: " + nowIso, "---", "");
    lines.push("# " + String(refl.question_text || "Reflection").replace(/\s+/g, " ").trim(), "");
    lines.push("> Growth assignment reflection, synced from your myICOR account.", "");
    lines.push("## My answer", "", String(refl.answer).trim(), "");
    if (refl.notes && String(refl.notes).trim()) {
      lines.push("## My notes", "", String(refl.notes).trim(), "");
    }
    const subs = this.renderSubAnswers(refl.question_answers, refl.question_notes);
    if (subs.length) {
      lines.push("## Sub-question answers", "", ...subs, "");
    }
    if (refl.ai_summary && String(refl.ai_summary).trim()) {
      lines.push("## AI summary (from myICOR)", "", String(refl.ai_summary).trim(), "");
    }
    return lines.join("\n");
  }
  /* question_answers is loosely-shaped JSON from the app; render what we can
   * recognize and silently skip the rest rather than dumping raw JSON. */
  renderSubAnswers(answers, notes) {
    const out = [];
    const push = (label, text) => {
      const t = String(text || "").trim();
      if (!t) return;
      if (label) out.push("- **" + String(label).replace(/\s+/g, " ").trim() + "**", "", "  " + t, "");
      else out.push("- " + t, "");
    };
    const walk = (val) => {
      if (Array.isArray(val)) {
        for (const item of val) {
          if (typeof item === "string") push(null, item);
          else if (item && typeof item === "object") {
            push(item.question || item.q || item.title || null, item.answer || item.a || item.text || item.value);
          }
        }
      } else if (val && typeof val === "object") {
        for (const [k, v] of Object.entries(val)) {
          if (typeof v === "string") push(k, v);
        }
      }
    };
    walk(answers);
    walk(notes);
    return out;
  }
  async syncReflections(progressCb) {
    if (this.syncInFlight) throw new Error("a sync is already running");
    this.syncInFlight = true;
    IcorKit.navChanged(this.app, "icor-for-life-connect");
    try {
      const vault = this.app.vault;
      const reflectionsDir = this.reflectionsDir();
      if (!vault.getFolderByPath(reflectionsDir)) await vault.createFolder(reflectionsDir);
      const existing = /* @__PURE__ */ new Set();
      const folder = vault.getFolderByPath(reflectionsDir);
      for (const f of folder && folder.children || []) {
        if (!(f instanceof import_obsidian6.TFile) || f.extension !== "md") continue;
        const head = String(await vault.cachedRead(f)).slice(0, 800);
        const m = head.match(/^myicor_id:\s*([0-9a-f-]{36})\s*$/m);
        if (m) existing.add(m[1]);
      }
      const remote = [];
      let offset = 0;
      for (; ; ) {
        const page = await this.mcpCall("get_my_notes", { answered_only: true, limit: 100, offset });
        remote.push(...page.reflections || []);
        if (!page.pagination || !page.pagination.hasMore) break;
        offset += 100;
        if (offset > 5e3) break;
      }
      const skipped = new Set(this.data.reflectionSync && this.data.reflectionSync.skippedIds || []);
      const fresh = remote.filter((r) => r.id && !existing.has(r.id) && !skipped.has(r.id));
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      let created = 0;
      for (const r of fresh) {
        const detail = await this.mcpCall("get_note_details", { note_id: r.id });
        const refl = detail.reflection;
        if (!refl || !refl.answer || !String(refl.answer).trim()) {
          skipped.add(r.id);
          continue;
        }
        const when = refl.answered_at || refl.completed_at || refl.created_at || nowIso;
        let path = reflectionsDir + "/" + String(when).slice(0, 10) + "_" + this.reflectionSlug(refl.question_text) + ".md";
        if (vault.getAbstractFileByPath(path)) {
          path = path.replace(/\.md$/, "-" + String(refl.id).slice(0, 8) + ".md");
        }
        if (vault.getAbstractFileByPath(path)) continue;
        await vault.create(path, this.reflectionNote(refl, nowIso));
        created++;
        if (progressCb) progressCb(created, fresh.length);
      }
      this.data.reflectionSync = {
        lastSyncAt: nowIso,
        lastCreated: created,
        totalLocal: existing.size + created,
        totalRemote: remote.length,
        skippedIds: [...skipped].slice(-500)
      };
      await this.saveSettings();
      return this.data.reflectionSync;
    } finally {
      this.syncInFlight = false;
      IcorKit.navChanged(this.app, "icor-for-life-connect");
    }
  }
  /* ---------------------------------------------- Claude context wiring -- */
  /* `.mcp.json` is a dotfile, which Obsidian's vault index does not list, so
   * it is read and written through the adapter. A file that is not valid
   * JSON is left exactly as it is: rewriting it would lose the member's
   * other servers. Returns whether myICOR is wired. */
  async wireClaude() {
    const adapter = this.app.vault.adapter;
    let cfg = {};
    if (await adapter.exists(".mcp.json")) {
      try {
        cfg = JSON.parse(await adapter.read(".mcp.json"));
      } catch (e) {
        new import_obsidian6.Notice("myICOR: your AI could not be connected, because the file .mcp.json in your vault could not be read. It was left as it is. Fix or remove it, then try again.", 12e3);
        return false;
      }
      if (!cfg || typeof cfg !== "object" || Array.isArray(cfg)) {
        new import_obsidian6.Notice("myICOR: your AI could not be connected, because the file .mcp.json in your vault could not be read. It was left as it is.", 12e3);
        return false;
      }
    }
    if (!cfg.mcpServers || typeof cfg.mcpServers !== "object") cfg.mcpServers = {};
    cfg.mcpServers.myicor = { type: "http", url: MCP_URL };
    await adapter.write(".mcp.json", JSON.stringify(cfg, null, 2) + "\n");
    return true;
  }
  async isClaudeWired() {
    const adapter = this.app.vault.adapter;
    if (!await adapter.exists(".mcp.json")) return false;
    try {
      const cfg = JSON.parse(await adapter.read(".mcp.json"));
      return !!(cfg.mcpServers && cfg.mcpServers.myicor);
    } catch (e) {
      return false;
    }
  }
  async ensureGitignore() {
    const adapter = this.app.vault.adapter;
    const lines = [this.app.vault.configDir + "/plugins/" + this.manifest.id + "/data.json"];
    if (this.secretsBackend() === "env-file") {
      lines.push(this.envFilePath());
      let at = null;
      try {
        at = await this.secretsStore().locate();
      } catch {
        at = null;
      }
      if (at && at.onLegacy && !lines.includes(at.active)) lines.push(at.active);
    }
    let gi = "";
    if (await adapter.exists(".gitignore")) gi = await adapter.read(".gitignore");
    const have = new Set(gi.split("\n").map((l) => l.trim()));
    const missing = lines.filter((l) => !have.has(l));
    if (!missing.length) return;
    const sep = gi === "" || gi.endsWith("\n") ? "" : "\n";
    await adapter.write(
      ".gitignore",
      gi + sep + "\n# ICOR Connect token store (hard rule 9: secrets never reach git)\n" + missing.join("\n") + "\n"
    );
  }
};

// src/main.js
module.exports = MyicorConnectPlugin;
Object.assign(module.exports, {
  /* The myICOR row in the App navigation (1.5.0), for the tests. */
  navItemFor,
  SECRET_ID_PREFIX,
  SECRET_FIELDS,
  SECRETS_BACKENDS,
  DEFAULT_ENV_FILE_PATH,
  LEGACY_ENV_FILE_PATH,
  BACKEND_LABELS,
  adoptEnvFilePath,
  legacyEnvFileFor,
  secretStorageUsable,
  defaultSecretsBackend,
  effectiveSecretsBackend,
  parseEnvFile,
  upsertEnvLine,
  normalizeEnvFilePath,
  splitPlaintextTokens,
  persistableData,
  KeychainBackend,
  EnvFileBackend,
  secretStatusText,
  MyicorConnectSettingTab,
  /* The settings page's words and its pure parts, for test/settings-tab.test.mjs. */
  CONNECT_COPY,
  accountStatus,
  accountFrom,
  agoText,
  reflectionsSub,
  tokenStatus,
  plainError,
  /* The dashboard view and its pages. */
  DashboardView,
  PAGES,
  pageFor,
  /* The sign-in helpers, exported for test/sign-in.test.mjs. */
  makePkce,
  b64url,
  escapeHtml,
  callbackHtml,
  /* The Home's model, exported for test/home.test.mjs. */
  HOME_PLACES,
  JOURNEY_SLUGS,
  JOURNEY_STAGES,
  journeyModel,
  CONNECT_API_VERSION,
  courseSlugOf,
  courseProgress,
  buildProgress,
  byUs,
  newestFromUs,
  nextCourse,
  homeModel,
  PLACE_MARK_SVG,
  MARK_PATH,
  MARK_VIEWBOX,
  MARK_WEIGHT,
  MARK_SVG,
  /* The stages, the folder table and the Outer World's two field readers,
     exported for test/folders.test.mjs. */
  STAGES,
  FOLDERS,
  folderFor,
  folderKicker,
  outerUnread,
  outerLinked,
  /* The colours from the schema, exported for test/colours.test.mjs. */
  paletteOf,
  schemaStageOf,
  typeColour,
  folderColour,
  colourVars,
  applySchemaStages,
  schemaFolderPaths,
  applySchemaFolders,
  nameOf,
  findFolder,
  BUILTIN_FOLDERS,
  ROLES,
  /* The ICOR kit this copy of Connect carries, for the tests. */
  IcorKit,
  /* The folder views, exported for test/scratchpad-capture-count.test.mjs. */
  RoomDashboardView
});
