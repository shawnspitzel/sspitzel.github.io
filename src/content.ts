// All site content lives here. Edit this file to update the website.
// Everything in [brackets] is a placeholder: replace it with real details.

import hqgLogo from "./icons/hqg-logo.svg?raw";
import everpureLogo from "./icons/everpure.svg?raw";
import iexLogo from "./icons/iex.svg?raw";
import mindsLogo from "./icons/minds-logo.svg?raw";
import modoLogo from "./icons/modo.svg?raw";
import uconnLogo from "./icons/uconn.svg?raw";

export type Link = { label: string; href: string };

export type Project = {
  name: string;
  description: string;
  tags: string[];
  authors?: string; // wrap your own name in **bold**
  image?: string; // shown on the projects page, served from public/
  imageAlt?: string;
  details: string[]; // paragraphs for the projects page
  links?: Link[];
};

export type Paper = {
  title: string;
  authors: string; // wrap your own name in **bold**
  venue: string;
  conference: string; // short form for the resume page
  year: number;
  image?: string; // thumbnail, served from public/
  imageAlt?: string;
  details: string[]; // paragraphs for the research page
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
    imageAlt: "architecture diagram of the husky quantitative group platform, including the backtester",
    details: [
      "husky quantitative group is a student-run systematic equities fund, and every strategy has to prove itself on historical data before it goes anywhere near the portfolio. hqg-backtester is the service that does that: members submit a python strategy and a date range, and get back performance metrics, an equity curve, and the full list of orders.",
      "the hard part is that it runs code other people wrote. each submission first goes through static analysis on its syntax tree, which checks imports, builtins, and attribute access against allowlists and blocklists. anything that passes runs in a locked-down docker container with no network, a read-only filesystem, dropped linux capabilities, and hard limits on memory, cpu, and processes.",
      "strategies only declare which tickers they trade, how often they run, and what portfolio weights they want. the service handles market data, execution, and metrics around that. it runs 13x faster than quantconnect, and members can use it over http or through the hqg command line tool, which can also profile a run and save graphs of the results.",
    ],
    links: [{ label: "code", href: "https://github.com/Husky-Quantitative-Group/hqg-backtester" }],
  },
  {
    name: "plex - file explorer",
    description:
      "a cross-platform file explorer written in c++20 supporting instant system-wide search, folder snapshots, and peer-to-peer file sharing.",
    tags: ["C++20", "Qt"],
    image: "projects/plex.svg",
    imageAlt: "illustration of a file explorer search with matching files listed below",
    details: [
      "plex is a desktop file explorer meant to replace finder and windows explorer for daily use. the goal is for it to feel faster than the native option: folders open instantly, search returns results as you type, and the interface never stalls.",
      "most of the design follows from that. the interface is designed to never touch the disk directly, with file system work kept on background threads so slow drives can't freeze it. the core is portable c++20 with no qt or operating system headers, and each platform plugs in through a small adapter. supporting a new os means writing an adapter instead of rewriting the app.",
      "it's still in progress. the macos core comes first, with file listing, basic file operations, and recursive search. a persistent search index, folder snapshots, and peer-to-peer sync between machines are planned on top of it.",
    ],
    links: [{ label: "code", href: "https://github.com/shawnspitzel/plex" }],
  },

  {
    name: "winsynth",
    description:
      "a real-time audio synthesizer written from scratch in c++20 using only win32 calls, with an imgui + direct3d interface for keyboard playing.",
    tags: ["C++20", "Win32", "Direct3D"],
    image: "projects/winsynth.svg",
    imageAlt: "illustration of a sine wave above a row of piano keys",
    details: [
      "winsynth is a synthesizer built to learn how real-time audio works at the system level. there is no audio library underneath it: samples are computed one at a time and handed straight to windows.",
      "sound is generated at 44.1khz and split into eight small blocks of 512 samples. a dedicated thread fills each block while the sound card plays the previous ones, and windows signals when a block is free to reuse. if the thread falls behind, you hear it, which makes the timing constraints very concrete.",
      "the computer keyboard doubles as a piano, with the bottom row covering octave four and the top row running from c5 to e6. notes can be held together, and the imgui + direct3d interface sits on top. next up are lock-free hot paths, an adsr envelope, and more waveforms beyond sine and square.",
    ],
    links: [{ label: "code", href: "https://github.com/shawnspitzel/winsynth" }],
  },
    {
    name: "triall: agentic memory system",
    description:
      "a self-learning l1/l2/l3 memory hierarchy for llms that condenses, evicts, and reconstructs context based on relevance, using soft-token embeddings scored by semantic salience.",
        
    tags: ["Python", "PyTorch"],
    image: "projects/semantic-forgetfulness.svg",
    imageAlt: "diagram of three memory tiers: l1 active context on gpu, l2 compressed working set on cpu, l3 gist store on cpu",
    details: [
      "language models treat their context window as one flat buffer. when it fills up, old content gets cut no matter how important it was, and as it grows, attention thins out and key details get buried. triall treats context like a cpu treats memory instead, as a hierarchy of caches.",
      "l1 holds the active context on the gpu, l2 holds a compressed working set, and l3 holds heavily compressed gists. content is placed by how much it matters, not how recent it is. compressed segments live in the model's own embedding space, so they can be fed back in directly as soft tokens.",
      "the main idea is that a cache miss is a training signal. if something was demoted and then needed later, that was a bad call, and the importance model learns from it while the system is running. when a gist has to be expanded again, the reconstructor is anchored to boundary sentences and named entities to keep it from making things up.",
    ],
    links: [{ label: "code", href: "https://github.com/shawnspitzel/semantic-forgetfulness" }],
  },
  ];

export const papers: Paper[] = [
  {
    title: "On the Safety of Graph Representation Learning",
    authors:
      "Xiaoguang Guo, Zehong Wang, Ziming Li, **Shawn Spitzel**, Soonwoo Kwon, Tianyi Ma, Yanfang Ye, Chuxu Zhang",
    venue: "International Conference on Learning Representations (ICLR), 2027",
    conference: "ICLR 2027",
    year: 2026,
    image: "papers/grl-safety.png",
    imageAlt: "overview of the grl-safety benchmark: datasets, methods, five safety axes, and cross-axis insights",
    details: [
      "graph models are usually judged on how well they do on clean data. that says little about what happens once they're deployed, where features are noisy, the data drifts, some classes are rare, and people want to know why a prediction was made.",
      "grl-safety is a benchmark for that gap. it tests twelve methods, from early topology-only embeddings to recent graph foundation models, on twenty-five graph datasets. every method is scored on five axes: corruption robustness, out-of-distribution generalization, class imbalance, fairness, and interpretation. results are reported per axis, since a single aggregate score would hide the trade-offs.",
      "the main finding is that no family of methods is safe across the board. foundation models have strengths on specific axes but don't dominate overall, and safety depends on how a model's design interacts with the part of the graph under stress. some conditions stay hard even for the best method, which points to a need for new training objectives and not just better model selection.",
    ],
    summary: "",
    href: "https://arxiv.org/abs/2605.06576",
    code: "https://github.com/GXG-CS/GRL-Safety",
  },
  {
    title: "Generalizing GNNs with Tokenized Mixture of Experts",
    authors:
      "Xiaoguang Guo, Zehong Wang, Jiazheng Li, **Shawn Spitzel**, Qi Yang, Kaize Ding, Jundong Li, Chuxu Zhang",
    venue: "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD), 2026",
    conference: "KDD 2026",
    year: 2026,
    image: "papers/stem-gnn.png",
    imageAlt: "a fixed gnn acting as a low-pass filter: it underfits a knowledge graph with high-frequency signal but stabilizes a noisy citation graph",
    details: [
      "once a graph neural network is deployed, its weights are frozen. it still has to fit clean data, generalize when the data shifts, and stay stable when inputs are corrupted. the paper shows these goals conflict: a model that processes every input the same way can only become more stable by ignoring signals it sometimes needs.",
      "the figure shows why. a fixed gnn behaves like a low-pass filter, which helps when the high frequencies are noise and hurts when they carry the signal.",
      "stem-gnn routes each input through a mixture of experts, so different graphs can take different computation paths. routing can be fragile, so two pieces keep it steady: a vector-quantized token layer between the encoder and the prediction head, and a lipschitz-regularized head that limits how much small changes get amplified. across nine node, link, and graph benchmarks, it is more robust to shifts and corruption while staying competitive on clean graphs.",
    ],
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
  {
    role: "Software Engineer Intern",
    org: "Modo Labs",
    icon: modoLogo,
    period: "Summer 2025",
    location: "Boston, MA",
    summary:
      "led development of an ai knowledge agent in python, fastapi, and langchain, backed by a pinecone rag pipeline with redis prompt caching that reached 99% response accuracy and cut api costs.",
  },

];

export const education: Job[] = [
  {
    role: "Computer Science + Mathematics",
    org: "University of Connecticut",
    icon: uconnLogo,
    period: "May 2027",
    location: "Storrs, CT",
    summary:
      "**Courses:** Computer Architecture, Systems Programming, Operating Systems, Cloud Computing, Database Systems\n**Involvement:** Vice President & Engineering Lead of Husky Quantitative Group, UConn Underwater Robotics Club",
  },
];

export const skills = [
  { label: "Languages", items: "Python, C++, C, Go, TypeScript, SQL, Bash" },
  { label: "Frameworks & Libraries", items: "FastAPI, LangChain, PyG, PyTorch, CUDA" },
  { label: "Tools", items: "Kubernetes, CMake, Ninja, AWS (EC2, S3, Lambda), Docker, Linux, Valgrind, Git" },
];

// Calligraphy down the left side of the page, with the note shown on hover.
export const calligraphy = {
  top: { text: "李霞", pinyin: "lǐ xiá", sounds: "lee shyah", note: "my girlfriend's name" },
  bottom: { text: "肖恩", pinyin: "xiào ēn", sounds: "shyow un", note: "my name — shawn, written in chinese" },
};
