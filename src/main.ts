import "./style.css";
import { profile, projects, papers, experience, education, skills, calligraphy, type Job } from "./content";
import everpureLogo from "./icons/everpure.svg?raw";
import githubLogo from "./icons/github.svg?raw";
import linkedinLogo from "./icons/linkedin.svg?raw";
import emailLogo from "./icons/email.svg?raw";
import iexLogo from "./icons/iex-box.svg?raw";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const linkIcons: Record<string, string> = { GitHub: githubLogo, LinkedIn: linkedinLogo, Email: emailLogo };

const iconLink = (href: string, label: string) =>
  `<a href="${esc(href)}" aria-label="${esc(label)}" title="${esc(label)}" class="text-neutral-500 hover:text-moss-dark [&>svg]:size-5">${linkIcons[label]}</a>`;

const proseLogos: Record<string, string> = { everpure: everpureLogo, iex: iexLogo };

// Inline markup for prose: **bold**, and {everpure} or {iex} for the logo icon.
const rich = (s: string) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold whitespace-nowrap text-neutral-900">$1</strong>')
    .replace(
      /\{(everpure|iex)\}/g,
      (_, name) =>
        `<span class="mr-1 inline-block h-[1em] align-[-0.125em] [&>svg]:h-full [&>svg]:w-auto" aria-hidden="true">${proseLogos[name]}</span>`,
    );

const section = (id: string, title: string, body: string) => `
  <section id="${id}" class="scroll-mt-16">
    <h2 class="mb-6 text-sm font-medium uppercase tracking-widest text-neutral-500">${title}</h2>
    ${body}
  </section>`;

const row = (left: string, right: string) => `
  <li class="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
    <span class="whitespace-nowrap text-sm tabular-nums text-neutral-900">${left}</span>
    <div>${right}</div>
  </li>`;

const page = document.body.dataset.page;

// sidebar #1: tab links
const nav = [
  { label: "home", href: "./" },
  { label: "projects", href: "projects.html" },
  { label: "research", href: "research.html" },
  { label: "resume", href: "resume.html" },
]
  .map(
    (t) =>
      `<a href="${t.href}" ${t.label === page ? 'aria-current="page"' : ""} class="tab hover:text-moss-dark aria-[current=page]:font-medium aria-[current=page]:text-moss"><span class="tab-text">${t.label}</span></a>`,
  )
  .join("");

// sidebar #2: watch
const watchTabs = [
  { label: "home", href: "./", angle: 0 },
  { label: "resume", href: "resume.html", angle: 90 },
  { label: "projects", href: "projects.html", angle: 180 },
  { label: "research", href: "research.html", angle: 270 },
];

const current = (label: string) => (label === page ? 'aria-current="page"' : "");

const tabRow = `
  <nav aria-label="Main" class="sidebar-watch mt-8 flex flex-wrap gap-x-8 gap-y-3 text-neutral-500 min-[85rem]:hidden">
    ${watchTabs.map((t) => `<a href="${t.href}" ${current(t.label)} class="hover:text-moss-dark aria-[current=page]:font-medium aria-[current=page]:text-moss">${t.label}</a>`).join("")}
  </nav>`;

// The band is a strip of evenly spaced links curving away from the case, so links shorten and narrow toward the far ends.
const bandLinkLength = 22.75;
const bandShortest = 130;
const bandLongest = 205;
const bandCurve = 1.35;
const bandPixelsPerLink = 120;

const drawBand = (shift: number, length: number) => {
  const bandLinks = length / bandLinkLength;
  const reach = (u: number) => 118 + (length * Math.sin(u * bandCurve)) / Math.sin(bandCurve);
  const halfWidth = (u: number) => 53 - 14 * u ** 1.2;
  let links = "";
  let hairs = "";
  for (const side of [-1, 1]) {
    const phase = (((-side * shift) % 1) + 1) % 1;
    for (let i = -1; i < bandLinks; i++) {
      const start = Math.max(0, (i + phase) / bandLinks);
      const end = Math.min(1, (i + phase + 0.9) / bandLinks);
      const near = reach(start);
      const height = reach(end) - near;
      if (end <= start || height < 1) continue;
      const y1 = near * side;
      const y2 = (near + height) * side;
      const wide = halfWidth(start);
      const slim = halfWidth(end);
      const round = Math.min(2, height / 2);
      const bend = round * side;
      links += `M${round - wide} ${y1}H${wide - round}Q${wide} ${y1} ${wide} ${y1 + bend}L${slim} ${y2 - bend}Q${slim} ${y2} ${slim - round} ${y2}H${round - slim}Q${-slim} ${y2} ${-slim} ${y2 - bend}L${-wide} ${y1 + bend}Q${-wide} ${y1} ${round - wide} ${y1}Z`;
      hairs += `M${4 - wide} ${y1 + height * 0.3 * side}H${wide - 4}`;
    }
  }
  return { links, hairs };
};

const lugs = `
    <path d="M54 -110V-133Q54 -137 58 -136L64 -134Q68 -133 69 -128L75 -99" class="watch-line"/>
    <path d="M-54 -110V-133Q-54 -137 -58 -136L-64 -134Q-68 -133 -69 -128L-75 -99" class="watch-line"/>`;

const minuteTrack = Array.from({ length: 60 }, (_, i) => {
  const hour = i % 5 === 0;
  return `<path d="M0 ${hour ? -90 : -93}V-97" transform="rotate(${i * 6})" class="${hour ? "watch-line" : "watch-hair"}"/>`;
}).join("");

const hourMarks = [30, 60, 120, 150, 210, 240, 300, 330]
  .map((a) => `<path d="M0 -80V-87" transform="rotate(${a})" class="watch-mark"/>`)
  .join("");

const watchLabel = (t: (typeof watchTabs)[number]) => {
  const arc = t.angle === 180 ? "M-74 0A74 74 0 0 0 74 0" : "M-63 0A63 63 0 0 1 63 0";
  const turn = t.angle === 180 ? 0 : t.angle;
  return `
    <path id="watch-${t.label}" d="${arc}" transform="rotate(${turn})"/>
    <text data-tab="${t.label}" text-anchor="middle" class="watch-label"><textPath href="#watch-${t.label}" startOffset="50%">${t.label}</textPath></text>`;
};

const watchLink = (t: (typeof watchTabs)[number]) => `
    <a href="${t.href}" ${current(t.label)} aria-label="${t.label}" data-angle="${t.angle}" data-tab="${t.label}" class="watch-tab">
      <path d="M0 0L-66.5 -66.5A94 94 0 0 1 66.5 -66.5Z" transform="rotate(${t.angle})" fill="transparent"/>
    </a>`;

const watch = `
  <div class="watch watch-drawing sidebar-watch hidden min-[85rem]:block" aria-hidden="true">
    <svg viewBox="-125 -330 250 660">
      <g class="watch-band"><path id="band-links" class="watch-line"/><path id="band-hairs" class="watch-hair"/></g>
      <g class="watch-case-body">
        ${lugs}
        <g transform="scale(1 -1)">${lugs}</g>
        <path d="M107 -9H110M107 9H110" class="watch-line"/>
        <rect x="110" y="-17" width="13" height="34" rx="3.5" class="watch-line"/>
        <clipPath id="crown-clip"><rect x="110" y="-15.5" width="13" height="31"/></clipPath>
        <g clip-path="url(#crown-clip)"><path id="crown-ridges" d="M112 -22H121M112 -16.5H121M112 -11H121M112 -5.5H121M112 0H121M112 5.5H121M112 11H121M112 16.5H121M112 22H121" class="watch-hair"/></g>
        <path d="M0 -116C55 -116 74 -102 84 -91C94 -80 107 -60 107 0C107 60 94 80 84 91C74 102 55 116 0 116C-55 116 -74 102 -84 91C-94 80 -107 60 -107 0C-107 -60 -94 -80 -84 -91C-74 -102 -55 -116 0 -116Z" class="watch-case"/>
        <circle r="99.5" class="watch-hair"/>
      </g>
      <g transform="scale(0.94)">
      <g class="watch-track">
        <circle r="101" class="watch-line"/>
        ${minuteTrack}
        ${hourMarks}
      </g>
      ${watchTabs.map(watchLabel).join("")}
      <g class="watch-hands">
        <path id="hour-hand" d="M-1.6 0L-3.4 -29L0 -35L3.4 -29L1.6 0Z"/>
        <path id="minute-hand" d="M-1.4 0L-2.6 -48L0 -54L2.6 -48L1.4 0Z"/>
        <g id="second-hand" class="watch-second"><path d="M0 16V-58"/><path d="M0 9V16" class="watch-counterweight"/></g>
        <circle r="3"/>
        <circle r="1" class="watch-pin"/>
      </g>
      </g>
    </svg>
  </div>
  <nav aria-label="Main" class="watch watch-links sidebar-watch hidden min-[85rem]:block">
    <svg viewBox="-125 -330 250 660">${watchTabs.map(watchLink).join("")}</svg>
  </nav>`;

const about = `
  <div class="flex flex-col gap-6 sm:flex-row sm:items-start">
    <img src="profile.jpg" alt="${esc(profile.name)}" width="740" height="740" class="w-68 shrink-0 rounded shadow-md">
    <div class="space-y-4 leading-relaxed">
      ${profile.about.map((p) => `<p>${rich(p)}</p>`).join("")}
    </div>
  </div>
  <div class="mt-10 flex flex-col gap-6 sm:flex-row sm:justify-center sm:gap-10">
    ${profile.interests
      .map(
        (g) => `
      <div>
        <p class="text-center font-medium text-neutral-900">${esc(g.label)}</p>
        <ul class="mt-2 list-disc space-y-1 pl-5 leading-relaxed marker:text-moss">
          ${g.items
            .map((i: string | { text: string; sub: string[] }) =>
              typeof i === "string"
                ? `<li>${rich(i)}</li>`
                : `<li>${rich(i.text)}
                    <ul class="mt-1 list-[circle] space-y-1 pl-5 text-neutral-600">
                      ${i.sub.map((x) => `<li>${rich(x)}</li>`).join("")}
                    </ul>
                  </li>`,
            )
            .join("")}
        </ul>
      </div>`,
      )
      .join("")}
  </div>`;

const bracketLink = (href: string | undefined, text: string) =>
  href
    ? `<span><span class="text-neutral-400">[</span><a href="${esc(href)}" class="text-sky-700 hover:underline">${text}</a><span class="text-neutral-400">]</span></span>`
    : "";

// Shared card for projects and papers: thumbnail on the left, details on the right.
const card = (c: {
  title: string;
  image?: string;
  authors?: string;
  meta?: string;
  links: { label: string; href?: string }[];
  summary?: string;
}) => `
  <li class="grid gap-5 sm:grid-cols-[16rem_1fr] sm:items-center sm:gap-8">
    ${
      c.image
        ? `<a href="${esc(c.links[0]?.href ?? c.image)}" class="block overflow-hidden rounded-lg border border-neutral-300 bg-white">
            <img src="${esc(c.image)}" alt="" loading="lazy" class="w-full">
          </a>`
        : "<div></div>"
    }
    <div>
      <h3 class="font-medium text-lg leading-snug text-neutral-900">${esc(c.title)}</h3>
      ${c.authors ? `<p class="mt-1 text-sm">${rich(c.authors)}</p>` : ""}
      ${c.meta ? `<p class="mt-1 text-sm italic text-neutral-500">${esc(c.meta)}</p>` : ""}
      ${
        c.links.some((l) => l.href)
          ? `<p class="mt-2 flex gap-4 text-sm">${c.links.map((l) => bracketLink(l.href, l.label)).join("")}</p>`
          : ""
      }
      ${c.summary ? `<p class="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600">${esc(c.summary)}</p>` : ""}
    </div>
  </li>`;

const paper = (p: (typeof papers)[number]) =>
  card({
    title: p.title,
    image: p.image,
    authors: p.authors,
    meta: p.venue,
    links: [
      { label: "paper", href: p.href },
      { label: "code", href: p.code },
    ],
    summary: p.summary,
  });

const project = (p: (typeof projects)[number]) => {
  const site = p.links?.[0]?.href;
  const code = p.links?.find((l) => l.label === "code")?.href;
  return `
  <li class="grid gap-1 sm:grid-cols-[16rem_1fr] sm:gap-8">
    <h3 class="font-semibold text-moss">
      ${site ? `<a href="${esc(site)}" class="hover:text-moss-dark">${esc(p.name)}</a>` : esc(p.name)}
      ${
        code
          ? `<a href="${esc(code)}" aria-label="${esc(p.name)} on GitHub" class="ml-0.5 inline-block h-[1em] align-[-0.125em] hover:text-moss-dark [&>svg]:h-full [&>svg]:w-auto">${githubLogo}</a>`
          : ""
      }
    </h3>
    <p class="leading-relaxed">${esc(p.description)}</p>
  </li>`;
};

const projectList = `
  <ul class="space-y-6">
    ${projects.map(project).join("")}
  </ul>`;

const paperList = `
  <ul class="space-y-10">
    ${papers.map(paper).join("")}
  </ul>`;

const entry = (e: {
  title: string;
  meta: string;
  image?: string;
  imageAlt?: string;
  details: string[];
  links: { label: string; href?: string }[];
}) => `
  <article>
    <h3 class="text-xl font-medium leading-snug text-neutral-900">${esc(e.title)}</h3>
    <div class="mt-2 space-y-1 text-sm text-neutral-500">${e.meta}</div>
    ${e.image ? `<img src="${esc(e.image)}" alt="${esc(e.imageAlt ?? "")}" class="mt-6 w-full rounded-lg border border-neutral-300">` : ""}
    <div class="mt-6 space-y-4 leading-relaxed">
      ${e.details.map((d) => `<p>${rich(d)}</p>`).join("")}
    </div>
    <p class="mt-4 flex gap-4 text-sm">${e.links.map((l) => bracketLink(l.href, l.label)).join("")}</p>
  </article>`;

const projectEntries = projects
  .map((p) => entry({ ...p, title: p.name, meta: `<p>${esc(p.tags.join(" · "))}</p>`, links: p.links ?? [] }))
  .join("");

const paperEntries = papers
  .map((p) =>
    entry({
      ...p,
      meta: `<p>${rich(p.authors)}</p><p class="italic">${esc(p.venue)}</p>`,
      links: [
        { label: "paper", href: p.href },
        { label: "code", href: p.code },
      ],
    }),
  )
  .join("");

const jobList = (jobs: Job[]) => `
  <ul class="space-y-6">
    ${jobs
      .map((j) =>
        row(
          `${esc(j.period)}<span class="block text-neutral-500">${esc(j.location)}</span>`,
          `<h3 class="font-medium text-neutral-900">${
             j.icon
               ? `<span class="mr-2 inline-block h-[1em] align-[-0.125em] [&>svg]:h-full [&>svg]:w-auto" aria-hidden="true">${j.icon}</span>`
               : ""
           }${esc(j.org)}</h3>
           <p class="text-sm text-neutral-500">${rich(j.role)}</p>
           ${j.summary ? `<p class="mt-1 whitespace-pre-line text-sm leading-relaxed">${rich(j.summary)}</p>` : ""}`,
        ),
      )
      .join("")}
  </ul>`;

const calligraphyMark = (side: "left" | "right") => `
  <div class="calligraphy calligraphy-${side}" aria-hidden="true">
    <span class="calligraphy-glyph">${esc(calligraphy[side].text)}</span>
  </div>
  <div class="calligraphy calligraphy-${side} calligraphy-hover">
    <span class="calligraphy-glyph">${esc(calligraphy[side].text)}</span>
    <p class="calligraphy-note">
      <span class="calligraphy-pinyin">${esc(calligraphy[side].pinyin)} · ${esc(calligraphy[side].sounds)}</span>
      ${rich(calligraphy[side].note)}
    </p>
  </div>`;

const iconAttrs =
  'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

const themeToggle = `
  <button id="theme-toggle" type="button" aria-label="Toggle dark mode" class="fixed right-4 top-4 z-10 rounded-full p-2 text-neutral-500 transition-colors hover:text-moss-dark">
    <svg ${iconAttrs} class="h-5 w-5 dark:hidden"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
    <svg ${iconAttrs} class="hidden h-5 w-5 dark:block"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
  </button>`;

const sidebarToggle = `
  <button id="sidebar-toggle" type="button" aria-label="Switch sidebar style" title="Switch sidebar style" class="fixed right-14 top-4 z-10 hidden rounded-full p-2 text-neutral-500 transition-colors hover:text-moss-dark xl:block">
    <svg ${iconAttrs} class="sidebar-watch h-5 w-5"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    <svg ${iconAttrs} class="sidebar-tabs h-5 w-5"><circle cx="12" cy="12" r="6"/><path d="M12 10v2l1 1M16.1 7.7l-.8-4A2 2 0 0 0 13.3 2h-2.7a2 2 0 0 0-2 1.6l-.8 4.1M7.9 16.4l.8 4a2 2 0 0 0 2 1.6h2.7a2 2 0 0 0 2-1.6l.8-4"/></svg>
  </button>`;

const innerShadow = `
  <svg width="0" height="0" class="absolute" aria-hidden="true">
    <filter id="inner-shadow" color-interpolation-filters="sRGB">
      <feComponentTransfer in="SourceGraphic" result="fill"><feFuncA type="linear" slope="0.25"/></feComponentTransfer>
      <feComponentTransfer in="SourceAlpha"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>
      <feGaussianBlur stdDeviation="3"/>
      <feOffset dx="4" dy="5"/>
      <feComposite in2="SourceAlpha" operator="in" result="shadow"/>
      <feMerge><feMergeNode in="fill"/><feMergeNode in="shadow"/></feMerge>
    </filter>
  </svg>`;

const entryPage = (title: string, entries: string) =>
  `<div class="mx-auto max-w-[46rem]">${section("entries", title, `<div class="space-y-20">${entries}</div>`)}</div>`;

const home = `
      <div class="mx-auto max-w-[46rem]">${section("about", "About", about)}</div>
      ${section("projects", "Projects", projectList)}
      ${section("research", "Selected Publications", paperList)}
      ${section("experience", "Experience", jobList(experience))}`;

const publicationList = `
  <ul class="space-y-6">
    ${papers
      .map((p) =>
        row(
          String(p.year),
          `<h3 class="font-medium text-neutral-900">${esc(p.title)} <span class="whitespace-nowrap text-sm font-normal italic text-neutral-500">${esc(p.conference)}</span></h3>
           <p class="text-sm text-neutral-500">${rich(p.authors)}</p>`,
        ),
      )
      .join("")}
  </ul>`;

const skillList = `
  <ul class="space-y-3">
    ${skills.map((s) => row(esc(s.label), `<p class="text-sm leading-relaxed">${esc(s.items)}</p>`)).join("")}
  </ul>`;

const resume = `
      ${section("education", "Education", jobList(education))}
      ${section("experience", "Experience", jobList(experience))}
      ${section("publications", "Publications", publicationList)}
      ${section("skills", "Technical Skills", skillList)}`;

const content =
  page === "projects"
    ? entryPage("Projects", projectEntries)
    : page === "research"
      ? entryPage("Research", paperEntries)
      : page === "resume"
        ? resume
        : home;

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  ${innerShadow}
  ${themeToggle}
  ${sidebarToggle}
  ${watch}
  ${calligraphyMark("left")}
  ${calligraphyMark("right")}
  <div class="mx-auto max-w-[60.5rem] px-6 py-16 sm:py-24">
    <header class="mx-auto mb-16 max-w-[46rem]">
      <div class="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <h1 class="flex items-center gap-3 text-3xl font-medium tracking-tight text-neutral-950">${esc(profile.name)}<img src="computer.png" alt="" width="38" height="37" class="mt-0.5 h-6 w-auto"></h1>
        <p class="flex gap-5">
          ${profile.links.map((l) => iconLink(l.href, l.label)).join("")}
          ${iconLink(`mailto:${profile.email}`, "Email")}
        </p>
      </div>
      <p class="mt-1 text-lg text-neutral-500">${esc(profile.tagline)}</p>
      <nav aria-label="Main" class="sidebar-tabs mt-8 flex flex-wrap gap-x-8 gap-y-3 text-neutral-500 xl:fixed xl:right-20 xl:top-1/2 xl:z-10 xl:mt-0 xl:-translate-y-1/2 xl:flex-col xl:items-end xl:gap-24">${nav}</nav>
      ${tabRow}
    </header>
    <main class="space-y-16">${content}
    </main>
  </div>`;

const root = document.documentElement;
root.dataset.sidebar = "watch";
try {
  if (localStorage.getItem("sidebar") === "tabs") root.dataset.sidebar = "tabs";
} catch {}

document.querySelector("#sidebar-toggle")!.addEventListener("click", () => {
  const sidebar = root.dataset.sidebar === "watch" ? "tabs" : "watch";
  root.dataset.sidebar = sidebar;
  try {
    localStorage.setItem("sidebar", sidebar);
  } catch {}
});

document.querySelector("#theme-toggle")!.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
});

// sidebar #2: the minute hand follows the cursor and the hour hand is geared to it at 1/12 speed
const dial = document.querySelector<SVGSVGElement>(".watch-links svg")!;
const drawing = document.querySelector<SVGSVGElement>(".watch-drawing svg")!;
const minuteHand = drawing.querySelector("#minute-hand")!;
const hourHand = drawing.querySelector("#hour-hand")!;
const restAngle = watchTabs.find((t) => t.label === page)?.angle ?? 0;

let handAngle = new Date().getHours() * 360 + restAngle;
let handSpeed = 0;
let handTarget = handAngle;
let pointedTab: string | null = null;
let secondAngle = 0;
try {
  const saved = JSON.parse(sessionStorage.getItem("watch-hands") ?? "null");
  sessionStorage.removeItem("watch-hands");
  if (saved) [handAngle, handSpeed, handTarget, pointedTab, secondAngle] = saved;
} catch {}

const nearestTurn = (from: number, to: number) => from + ((((to - from + 180) % 360) + 360) % 360) - 180;
let handFrame = 0;
let handTime = 0;

const drawHands = () => {
  minuteHand.setAttribute("transform", `rotate(${handAngle})`);
  hourHand.setAttribute("transform", `rotate(${handAngle / 12})`);
};

const moveHands = (now: number) => {
  const dt = Math.max(0, Math.min((now - handTime) / 1000, 1 / 30));
  handTime = now;
  handSpeed += ((handTarget - handAngle) * 90 - handSpeed * 14) * dt;
  handAngle += handSpeed * dt;
  const settled = Math.abs(handTarget - handAngle) < 0.05 && Math.abs(handSpeed) < 0.05;
  if (settled || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    handAngle = handTarget;
    handSpeed = 0;
  }
  drawHands();
  handFrame = handAngle === handTarget ? 0 : requestAnimationFrame(moveHands);
};

const aimHands = (angle: number) => {
  handTarget = nearestTurn(handTarget, angle);
  if (handFrame || handAngle === handTarget) return;
  handTime = performance.now();
  handFrame = requestAnimationFrame(moveHands);
};

const pointAt = (label: string | null) => {
  pointedTab = label;
  drawing.querySelectorAll<SVGTextElement>(".watch-label").forEach((text) => text.classList.toggle("is-pointed", text.dataset.tab === label));
};

const rest = () => {
  pointAt(null);
  aimHands(restAngle);
};

window.addEventListener("pointermove", (e) => {
  const target = e.target as Element;
  if (!dial.contains(target)) return rest();
  pointAt(target.closest<SVGAElement>(".watch-tab")?.dataset.tab ?? null);
  const box = dial.getBoundingClientRect();
  const x = e.clientX - box.left - box.width / 2;
  const y = e.clientY - box.top - box.height / 2;
  if (Math.hypot(x, y) < box.width * 0.04) return;
  const angle = (Math.atan2(x, -y) * 180) / Math.PI;
  const tab = Math.round(angle / 90) * 90;
  const offset = angle - tab;
  aimHands(tab + offset * Math.abs(offset / 45) ** 1.5);
});
document.documentElement.addEventListener("pointerleave", rest);
dial.addEventListener("click", (e) => {
  if ((e.target as Element).closest("[aria-current]")) e.preventDefault();
});
dial.addEventListener("focusin", (e) => {
  const { tab, angle } = (e.target as Element).closest<SVGAElement>("a")!.dataset;
  pointAt(tab ?? null);
  aimHands(Number(angle));
});
dial.addEventListener("focusout", rest);

// sidebar #2: the second hand tracks scroll progress, stopping at 59 seconds so the bottom never reads as the top
const secondHand = drawing.querySelector("#second-hand")!;
const crownRidges = drawing.querySelector("#crown-ridges")!;
const bandLinkPath = drawing.querySelector("#band-links")!;
const bandHairPath = drawing.querySelector("#band-hairs")!;
let scrollFrame = 0;
let scrollTime = 0;

const scrollAngle = () => {
  const range = root.scrollHeight - root.clientHeight;
  return range > 0 ? Math.max(0, Math.min(window.scrollY / range, 1)) * 354 : 0;
};

const drawScroll = () => {
  secondHand.setAttribute("transform", `rotate(${secondAngle})`);
  crownRidges.setAttribute("transform", `translate(0 ${(-secondAngle / 4) % 5.5})`);
  const range = root.scrollHeight - root.clientHeight;
  const scrolled = (secondAngle / 354) * range;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const length = bandShortest + (bandLongest - bandShortest) * (still ? 0.7 : Math.min(1, Math.max(0, secondAngle / 354)));
  const band = drawBand(still ? 0 : scrolled / bandPixelsPerLink, length);
  drawing.style.setProperty("--band-tip", `${((212 - length) / 660) * 100}%`);
  bandLinkPath.setAttribute("d", band.links);
  bandHairPath.setAttribute("d", band.hairs);
  const fade = (distance: number) => Math.max(0, 1 - distance / (root.clientHeight * 0.5));
  drawing.style.setProperty("--fade-top", String(fade(scrolled)));
  drawing.style.setProperty("--fade-bottom", String(fade(range - scrolled)));
};

const moveScroll = (now: number) => {
  const dt = Math.max(0, Math.min((now - scrollTime) / 1000, 1 / 30));
  scrollTime = now;
  const target = scrollAngle();
  secondAngle += (target - secondAngle) * (1 - Math.exp(-9 * dt));
  if (Math.abs(target - secondAngle) < 0.05 || matchMedia("(prefers-reduced-motion: reduce)").matches) secondAngle = target;
  drawScroll();
  scrollFrame = secondAngle === target ? 0 : requestAnimationFrame(moveScroll);
};

const followScroll = () => {
  if (scrollFrame) return;
  scrollTime = performance.now();
  scrollFrame = requestAnimationFrame(moveScroll);
};

drawHands();
pointAt(pointedTab);
aimHands(pointedTab ? handTarget : restAngle);
drawScroll();
window.addEventListener("scroll", followScroll, { passive: true });
new ResizeObserver(followScroll).observe(document.body);

window.addEventListener("pageswap", () => {
  try {
    sessionStorage.setItem("watch-hands", JSON.stringify([handAngle, handSpeed, handTarget, pointedTab, secondAngle]));
  } catch {}
});


// sidebar #1: hover physics, carried across page changes
type TabMotion = { angle: number; speed: number; scale: string };

const floatTab = (tab: HTMLElement, saved?: TabMotion) => {
  const text = tab.querySelector<HTMLElement>(".tab-text")!;
  const stiffness = 6;
  const damping = 1.2;
  const waterDrag = 0.08;
  const cursorDrag = 0.001;
  const degrees = 180 / Math.PI;
  let angle = saved?.angle ?? 0;
  let speed = saved?.speed ?? 0;
  let last = 0;
  let lastMove = 0;
  let frame = 0;

  const inertia = () => (tab.offsetWidth / 56) ** 3;

  const step = (now: number) => {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    const torque = -stiffness * angle - damping * speed - waterDrag * speed * Math.abs(speed);
    speed += (torque / inertia()) * dt;
    angle += speed * dt;
    const settled = Math.abs(angle) < 0.01 && Math.abs(speed) < 0.01;
    if (settled) angle = speed = 0;
    text.style.rotate = `${angle}deg`;
    frame = settled ? 0 : requestAnimationFrame(step);
  };

  const start = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  tab.addEventListener("pointermove", (e) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { offsetWidth: width, offsetHeight: height } = tab;
    const x = e.offsetX - width / 2;
    const y = e.offsetY - height / 2;
    const dx = Math.max(-width, Math.min(width, e.movementX));
    const dy = Math.max(-height, Math.min(height, e.movementY));
    const dt = Math.min((e.timeStamp - lastMove) / 1000, 1 / 60);
    lastMove = e.timeStamp;
    const cursorSweep = (x * dy - y * dx) * degrees;
    const textSweep = speed * (x * x + y * y) * dt;
    speed += (cursorDrag * (cursorSweep - textSweep)) / inertia();
    start();
  });

  if (saved) {
    text.style.rotate = `${angle}deg`;
    text.style.scale = saved.scale;
    const release = () => (text.style.scale = "");
    setTimeout(() => window.addEventListener("pointermove", release, { once: true }), 400);
    start();
  }

  return (): TabMotion => ({ angle, speed, scale: getComputedStyle(text).scale });
};

let savedMotion: TabMotion[] = [];
try {
  savedMotion = JSON.parse(sessionStorage.getItem("tab-motion") ?? "[]");
  sessionStorage.removeItem("tab-motion");
} catch {}

const tabMotions = Array.from(document.querySelectorAll<HTMLElement>(".tab"), (tab, i) => floatTab(tab, savedMotion[i]));

window.addEventListener("pageswap", () => {
  try {
    sessionStorage.setItem("tab-motion", JSON.stringify(tabMotions.map((motion) => motion())));
  } catch {}
});
