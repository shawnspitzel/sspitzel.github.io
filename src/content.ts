// All site content lives here. Edit this file to update the website.
// Everything in [brackets] is a placeholder: replace it with real details.

import hqgLogo from "./icons/hqg-logo.svg?raw";
import everpureLogo from "./icons/everpure.svg?raw";
import iexLogo from "./icons/iex.svg?raw";
import mindsLogo from "./icons/minds-logo.svg?raw";

export type Link = { label: string; href: string };

export type Project = {
  name: string;
  description: string;
  tags: string[];
  authors?: string; // wrap your own name in **bold**
  image?: string; // thumbnail, served from public/
  links?: Link[];
};

export type Paper = {
  title: string;
  authors: string; // wrap your own name in **bold**
  venue: string;
  year: number;
  image?: string; // thumbnail, served from public/
  summary?: string;
  href?: string;
  code?: string;
};

export type Job = {
  role: string;
  org: string;
  icon?: string; // inline SVG markup for the small logo shown before the org name
  period: string; // e.g. "Spring '26 – Present"
  location: string;
  summary: string;
};

export const profile = {
  name: "shawn spitzel",
  tagline: "computer science student at uconn",
  email: "shawnspitzel@gmail.com",
  about: [
  "fourth-year cs + math student at the university of connecticut, interested in writing high-performance software.",
"i will be working at **iex** {iex}this summer on the options exchange team (c++). previously interned at **everpure** {everpure}on the modern virtualization org (kubernetes, go, c++).",
"i was also previously apart of the **minds** (machine intelligence & data science) lab, researching graph foundational model safety.",
  ],
  interests: [
    {
      label: "technical interests",
      items: [
        // { text: "high performance computing", sub: ["parallel comp, optimization"] },
        "systems programming",
        // "programming languages & compilers",
        // { text: "operating systems", sub: ["virtualization, security"] },
        "graph machine learning",
       "databases & file systems" 
      ],
    },
    {
      label: "non-technical interests",
      items: ["music production", "basketball", "art & 3d animation" ],
    },
    {
      label: "currently learning",
      items: ["computer networking", "linux ebpf", "agentic security"],
    },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/shawnspitzel" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shawn-spitzel-b16b47298" },

  ] satisfies Link[],
};

export const projects: Project[] = [
   {
    name: "hqg-backtester",
    description:
      "a backtesting service for husky quantitative group, 13x faster than quantconnect's. validates and executes trading strategies on historical data in containerized sandboxes.",
    tags: ["Python", "FastAPI", "Docker"],
    image: "projects/hqg.png",
    links: [{ label: "code", href: "https://github.com/Husky-Quantitative-Group/hqg-backtester" }],
  },
  {
    name: "plex - file explorer",
    description:
      "a cross-platform file explorer written in c++20 supporting instant system-wide search, folder snapshots, and peer-to-peer file sharing.",
    tags: ["C++20", "Qt"],
    links: [{ label: "code", href: "https://github.com/shawnspitzel/plex" }],
  },

  {
    name: "winsynth",
    description:
      "a real-time audio synthesizer written from scratch in c++20 using only win32 calls, with an imgui + direct3d interface for keyboard playing.",
    tags: ["C++20", "Win32", "Direct3D"],
    image: "projects/winsynth.svg",
    links: [{ label: "code", href: "https://github.com/shawnspitzel/winsynth" }],
  },
    {
    name: "triall: agentic memory system",
    description:
      "a self-learning l1/l2/l3 memory hierarchy for llms that condenses, evicts, and reconstructs context based on relevance, using soft-token embeddings scored by semantic salience.",
        
    tags: ["Python", "PyTorch"],
    image: "projects/semantic-forgetfulness.svg",
    links: [{ label: "code", href: "https://github.com/shawnspitzel/semantic-forgetfulness" }],
  },
  ];

export const papers: Paper[] = [
  {
    title: "On the Safety of Graph Representation Learning",
    authors:
      "Xiaoguang Guo, Zehong Wang, Ziming Li, **Shawn Spitzel**, Soonwoo Kwon, Tianyi Ma, Yanfang Ye, Chuxu Zhang",
    venue: "International Conference on Learning Representations (ICLR), 2027",
    year: 2026,
    image: "papers/grl-safety.png",
    summary: "",
    href: "https://arxiv.org/abs/2605.06576",
    code: "https://github.com/GXG-CS/GRL-Safety",
  },
  {
    title: "Generalizing GNNs with Tokenized Mixture of Experts",
    authors:
      "Xiaoguang Guo, Zehong Wang, Jiazheng Li, **Shawn Spitzel**, Qi Yang, Kaize Ding, Jundong Li, Chuxu Zhang",
    venue: "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD), 2026",
    year: 2026,
    image: "papers/stem-gnn.png",
    summary:
        "",
    href: "https://arxiv.org/abs/2602.09258",
    code: "https://github.com/GXG-CS/STEM-GNN",
  },
];

export const experience: Job[] = [
  {
    role: "Incoming Software Engineer Intern",
    org: "IEX Group",
    icon: iexLogo,
    period: "Summer 2027",
    location: "New York, NY",
    summary: "joining the options exchange team to work on low-latency c++ trading systems.",
  },
  {
    role: "Engineering Lead",
    org: "Husky Quantitative Group",
    icon: hqgLogo,
    period: "Spring 2026 – Present",
    location: "Storrs, CT",
    summary:
      "led engineering and systems development for a 12-student systematic equities fund running a $50k+ portfolio.",
  },
   {
    role: "Software Engineer Intern",
    org: "Everpure (f.k.a Pure Storage)",
    icon: everpureLogo,
    period: "Summer 2026",
    location: "Santa Clara, CA",
    summary:
      "shipped pike, a go controller that surfaces flasharray alerts as kubernetes events on the affected pods, and extended purity//fa's c++ alert suite with low-capacity and qos-throttling detection.",
  },
 {
    role: "Undergraduate Research Assistant",
    org: "MINDs (Machine Intelligence and Data Science) Lab",
    icon: mindsLogo,
    period: "Fall 2026 – Fall 2027",
    location: "Storrs, CT",
    summary:
      "co-authored two papers on gnn safety and graph foundation models (kdd '26, iclr '27). built a tokenized mixture-of-experts gnn encoder in pytorch and cut output variance 14% with lipschitz-regularized heads.",
  },

];

// Calligraphy down either side of the page, with the note shown on hover.
export const calligraphy = {
  left: { text: "李霞", pinyin: "lǐ xiá", sounds: "lee shyah", note: "my girlfriend's name" },
  right: { text: "肖恩", pinyin: "xiào ēn", sounds: "shyow un", note: "my name — shawn, written in chinese" },
};
