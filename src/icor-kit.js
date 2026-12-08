/* ICOR Connect: the ICOR kit (plain JavaScript, `var IcorKit`), exactly as ICOR Objects' kit/sync.mjs writes it,
 * between its BEGIN and END lines. Not a module and never imported: the build puts the block, as it is,
 * at the top of main.js right after 'use strict', so every module uses the global `IcorKit`. The build reads the kit
 * from here, so the repository builds main.js from its own files alone. Never edit the block: change kit/ in ICOR
 * Objects, then sync (a sync that writes the kit into main.js is taken over here by the next npm run build). */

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
