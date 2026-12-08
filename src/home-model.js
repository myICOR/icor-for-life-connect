import { BASE_URL } from './constants.js';

/* THE HOME (0.17.0): app.myicor.com's Home, `app/(app)/page.tsx`, in the plugin. The page head (the weekday, "Find your
 * way back to clear", where you left off as one line), the newest from Tom and Paco, one place card per product on the
 * roadmap with its progress (INKLINE .ik-placecard, DESIGN §46), then what lives on app.myicor.com only and what lives in
 * this vault. Only what the myICOR MCP serves is drawn as data; the rest is a link, never a guess. */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
/* The four courses of the ICOR Journey, Input to Refine (myicor-27 lib/journey.ts). */
const JOURNEY_SLUGS = ['digital-note-taking-like-a-pro', 'pkm', 'task-management', 'automation'];
/* The products in the order of the app's menu, with the app's own lines. `slugs`: the courses whose progress is the
 * card's meter; `build`: the meter comes from the Build outline; `note`: what the card says without a meter. */
const HOME_PLACES = [
  { place: 'kickstart', label: 'ICOR Kickstart', path: '/kickstart', line: 'The foundations, free for every member.', slugs: ['kickstart', 'icor-kickstart'], note: 'Your steps are on app.myicor.com' },
  { place: 'journey', label: 'ICOR Journey', path: '/journey', line: 'Your own system: Input, Control, Output, Refine.', slugs: JOURNEY_SLUGS, note: 'Your progress is on app.myicor.com' },
  { place: 'teams', label: 'ICOR Teams', path: '/teams', line: 'The same system, run as a team.', slugs: ['icor-teams'], fallbackSlugs: ['project-management'], note: 'Your progress is on app.myicor.com' },
  { place: 'aynic', label: 'ICOR AI', text: 'AI', path: '/icorai', line: 'Make AI work inside your system.', tag: 'Soon', note: 'Opening soon: 49 lessons in seven modules' },
  { place: 'coaching', label: 'ICOR Coaching', path: '/coaching', line: 'Live with Tom and Paco, every week.', tag: 'Inner Circle', note: 'The next sessions and every recording are on app.myicor.com' },
  { place: 'build', label: 'ICOR Build', path: '/build', line: 'Your own tools, built with AI: in Obsidian, or from scratch.', tag: 'Optional', build: true, note: 'Your build is on app.myicor.com' },
];
/* What only app.myicor.com has for now (the MCP serves none of it): rows that open it there. */
const HOME_ELSEWHERE = [
  { icon: 'at-sign', title: 'Mentions and replies', sub: 'Your inbox', path: '/inbox' },
  { icon: 'calendar', title: 'Coming up', sub: 'The next events and coaching sessions', path: '/events' },
  { icon: 'vote', title: 'This week’s poll', sub: 'Polls', path: '/polls' },
];

/** A course's slug, from its app link (get_courses gives `url`, not the slug). */
function courseSlugOf(c) {
  const m = /\/courses\/([^/?#]+)/.exec(String((c && c.url) || ''));
  return m ? m[1] : String((c && c.slug) || '');
}

/** { done, total } over the required lessons of the courses with these slugs, or null when none is listed. */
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

/** { done, total } of the ICOR Build path from get_aynic_course's outline (text): the lesson lines before the lessons
 *  that moved to another journey, "(built)" on the ones the member built. Null when the outline has no lesson lines. */
function buildProgress(text) {
  const src = String(text || '');
  const cut = src.indexOf('\n## Moved to');
  let done = 0, total = 0;
  for (const line of (cut >= 0 ? src.slice(0, cut) : src).split('\n')) {
    if (!/^- \S+ · /.test(line)) continue;
    total += 1;
    if (/ \(built\):/.test(line)) done += 1;
  }
  return total ? { done, total } : null;
}

/** By Tom or Paco (the app's rule: no author reads as theirs). */
function byUs(r) { return /tom|paco/i.test(String((r && r.author) || 'Tom & Paco')); }

/** The newest video, article and podcast by Tom and Paco, in that order, from get_latest_resources (newest first). */
function newestFromUs(resources) {
  const list = (resources || []).filter(byUs);
  const pick = (re) => list.find((r) => re.test(String(r.type || '')));
  return [pick(/video/i), pick(/article/i), pick(/podcast/i)].filter(Boolean);
}

/** The course to pick up: the first journey course not finished, Input to Refine, then ICOR Teams. */
function nextCourse(courses) {
  const order = [...JOURNEY_SLUGS, 'icor-teams'];
  for (const slug of order) {
    const c = (courses || []).find((x) => courseSlugOf(x) === slug);
    if (c && (Number(c.progress_percent) || 0) < 100) return c;
  }
  return null;
}

/** Everything the Home draws, from the fetched data; pure, so the gate can read it. */
function homeModel(data) {
  const d = data || {};
  const courses = (d.courses && d.courses.courses) || [];
  const cards = HOME_PLACES.map((p) => {
    let meter = null;
    if (p.build) meter = buildProgress(d.buildOutline);
    else if (p.slugs) meter = courseProgress(courses, p.slugs) || (p.fallbackSlugs ? courseProgress(courses, p.fallbackSlugs) : null);
    let count = meter ? meter.done + ' of ' + meter.total + (p.build ? ' built' : ' done') : null;
    let frac = meter ? meter.done / meter.total : null;
    /* The journey without its courses listed: the server's own share of the journey. */
    const pct = d.journey && d.journey.journey_complete_percent;
    if (!meter && p.place === 'journey' && typeof pct === 'number' && pct >= 0 && pct <= 100) {
      frac = pct / 100;
      count = Math.round(pct) + '% of the journey';
    }
    return {
      place: p.place, label: p.label, text: p.text || null, line: p.line, tag: p.tag || null,
      url: BASE_URL + p.path, frac, count, note: count ? null : p.note,
    };
  });
  return {
    cards,
    newest: newestFromUs(d.latest && d.latest.resources),
    next: nextCourse(courses),
    elsewhere: HOME_ELSEWHERE.map((e) => ({ icon: e.icon, title: e.title, sub: e.sub, url: BASE_URL + e.path })),
  };
}

/* THE JOURNEY, FOR THE SUITE (1.3.0). ICOR Focus shows an ICOR Journey card from api.journey(); this is what it reads,
 * worked out from what Connect already holds (the Home's last data, the lessons it read for "Up next"), never from a
 * call of its own. The four journey courses are the four stages, Input to Refine. */
const JOURNEY_STAGES = ['input', 'control', 'output', 'refine'];
/** The version of api ("1"): journey() and open(). */
const CONNECT_API_VERSION = '1';

/** The member's journey for another plugin: { signedIn, stage, currentLesson: {title, url}, growthAssignment: {title,
 *  done} }; every field but signedIn is null when Connect is signed out or has nothing for it yet. `home`: the Home's
 *  data (fetchHomeData); `lessonsOf(courseId)`: the get_lessons answer already read for a course, or null. Pure. */
function journeyModel(home, signedIn, lessonsOf) {
  const none = { signedIn: !!signedIn, stage: null, currentLesson: null, growthAssignment: null };
  if (!signedIn || !home || typeof home !== 'object') return none;
  const j = (home.journey && typeof home.journey === 'object') ? home.journey : {};
  const courses = (home.courses && home.courses.courses) || [];
  const text = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null);

  /* The stage: the server's word when it gives one, else the first journey course not finished. */
  let stage = [j.current_stage, j.stage].map((v) => String(v || '').trim().toLowerCase()).find((v) => JOURNEY_STAGES.includes(v)) || null;
  if (!stage) {
    const listed = JOURNEY_SLUGS.map((slug) => courses.find((c) => courseSlugOf(c) === slug) || null);
    const open = listed.findIndex((c) => c && (Number(c.progress_percent) || 0) < 100);
    if (open >= 0) stage = JOURNEY_STAGES[open];
    else if (listed.every(Boolean)) stage = JOURNEY_STAGES[JOURNEY_STAGES.length - 1];
  }

  /* The lesson: the server's, else the next one Connect read for "Up next", else that course. */
  let currentLesson = null;
  const sl = j.current_lesson || j.next_lesson;
  if (sl && typeof sl === 'object' && text(sl.title || sl.name)) currentLesson = { title: text(sl.title || sl.name), url: text(sl.url) };
  if (!currentLesson) {
    const course = nextCourse(courses);
    if (course) {
      const payload = typeof lessonsOf === 'function' ? lessonsOf(course.id) : null;
      const next = payload && Array.isArray(payload.lessons) ? payload.lessons.find((l) => l && !l.completed) : null;
      currentLesson = next && text(next.title)
        ? { title: text(next.title), url: text(next.url) || text(course.url) }
        : (text(course.name) ? { title: text(course.name), url: text(course.url) } : null);
    }
  }

  /* The growth assignment: only when the server names one. */
  let growthAssignment = null;
  const ga = j.growth_assignment || j.current_growth_assignment || j.next_growth_assignment;
  if (ga && typeof ga === 'object' && text(ga.title || ga.name || ga.question_text)) {
    growthAssignment = { title: text(ga.title || ga.name || ga.question_text), done: !!(ga.done || ga.completed || ga.is_completed || ga.answered) };
  }
  return { signedIn: true, stage, currentLesson, growthAssignment };
}

/** A date as the app writes it: 20 Nov 2026. */
function shortDate(v) {
  const t = v ? new Date(v) : null;
  return t && !isNaN(t) ? t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
}

export {
  DAYS, JOURNEY_SLUGS, HOME_PLACES, courseSlugOf, courseProgress, buildProgress, byUs, newestFromUs, nextCourse,
  homeModel, JOURNEY_STAGES, CONNECT_API_VERSION, journeyModel, shortDate,
};
