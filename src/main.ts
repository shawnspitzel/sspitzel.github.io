import "./style.css";
import { profile, projects, papers, experience, calligraphy } from "./content";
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

// Outline icons (Lucide shapes) drawn in currentColor so they follow link hover.
const navIcons: Record<string, string> = {
  about: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  projects:
    '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  research:
    '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  experience:
    '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
};

const nav = ["about", "projects", "research", "experience"]
  .map(
    (id) =>
      `<a href="#${id}" class="inline-flex items-center gap-1.5 hover:text-moss-dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-[0.95em] w-[0.95em]" aria-hidden="true">${navIcons[id]}</svg>${id}</a>`,
  )
  .join("");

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
      <h3 class="font-serif text-lg leading-snug text-neutral-900">${esc(c.title)}</h3>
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

const jobList = `
  <ul class="space-y-6">
    ${experience
      .map((j) =>
        row(
          `${esc(j.period)}<span class="block text-neutral-500">${esc(j.location)}</span>`,
          `<h3 class="font-medium text-neutral-900">${
             j.icon
               ? `<span class="mr-2 inline-block h-[1em] align-[-0.125em] [&>svg]:h-full [&>svg]:w-auto" aria-hidden="true">${j.icon}</span>`
               : ""
           }${esc(j.org)}</h3>
           <p class="text-sm text-neutral-500">${esc(j.role)}</p>
           <p class="mt-1 text-sm leading-relaxed">${esc(j.summary)}</p>`,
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

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  ${innerShadow}
  ${themeToggle}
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
      <!-- <nav class="mt-6 flex gap-5 text-base font-medium text-moss">${nav}</nav> -->
    </header>
    <main class="space-y-16">
      <div class="mx-auto max-w-[46rem]">${section("about", "About", about)}</div>
      ${section("projects", "Projects", projectList)}
      ${section("research", "Selected Publications", paperList)}
      ${section("experience", "Experience", jobList)}
    </main>
  </div>`;

document.querySelector("#theme-toggle")!.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
});
