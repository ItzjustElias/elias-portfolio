import type { Project } from "../types/Project.type";

export const PROJECTS: Project[] = [
  {
    id: "zero",
    title: "This site",
    pkg: "web",
    frame: "ThisSite",
    ext: "ts",
    year: "2026",
    role: "Developer",
    context: "Portfolio",
    summary: "The page you are on. Formatted like a Minecraft crash report.",
    body: [
      "Next.js, exported as static files and deployed to GitHub Pages on every push to master. One font, no cookies, no third-party requests.",
      "The previous version was a sketchbook with hand-drawn charts. This one is a crash report, because a lot of my code so far has been Minecraft mods.",
    ],
    stack: ["Next.js", "TypeScript"],
    repo: "https://github.com/ItzjustElias/elias-portfolio",
  },
  {
    id: "portbuster",
    title: "Port Buster",
    pkg: "vscode",
    frame: "PortBuster",
    ext: "ts",
    year: "2026",
    role: "Developer",
    context: "VS Code extension",
    summary: "Lists the ports in use and kills the process behind one with a click.",
    body: [
      "When port 3000 or 8080 is taken, the usual routine is hunting for a PID in the terminal. Port Buster puts that list inside the editor and lets you stop the process from there.",
      "Published on the VS Code Marketplace.",
    ],
    stack: ["TypeScript", "VS Code", "Extension"],
    repo: "https://github.com/ItzjustElias/port-buster",
  },
  {
    id: "csvtableviewer",
    title: "CSV Table Viewer",
    pkg: "vscode",
    frame: "CsvTableViewer",
    ext: "ts",
    year: "2026",
    role: "Developer",
    context: "VS Code extension",
    summary: "Opens CSV files as a table inside VS Code.",
    body: [
      "Raw comma-separated files are hard to read as text. This extension renders them as a styled, interactive table, so checking a data file does not mean leaving the editor.",
      "Published on the VS Code Marketplace.",
    ],
    stack: ["TypeScript", "VS Code", "Extension"],
    repo: "https://github.com/ItzjustElias/csv-table-viewer",
  },
  {
    id: "connectivityhook",
    title: "useConnectivity",
    pkg: "react",
    frame: "useConnectivity",
    ext: "ts",
    year: "2026",
    role: "Developer",
    context: "React hook",
    summary: "A small hook that tracks whether the user is online.",
    body: [
      "Built on the browser's Network Information API and the online and offline events. Drop it into a component and the interface can react when the connection drops.",
    ],
    stack: ["TypeScript", "React", "Hooks"],
    repo: "https://github.com/ItzjustElias/connectivityHook",
  },
  {
    id: "minecraft",
    title: "Fast Math",
    pkg: "mc",
    frame: "FastMath",
    ext: "java",
    year: "2024",
    role: "Lead developer",
    context: "Minecraft Fabric mod",
    summary: "Faster math for Minecraft's rendering and world generation.",
    body: [
      "Fast Math swaps in quicker approximations for trigonometric functions and matrix calculations, which lowers CPU overhead during heavy rendering and world generation.",
      "Most of the Java was worked out with help from AI. It is wired in through Mixins, so the original Minecraft code never has to be modified.",
    ],
    stack: ["Java", "Gradle", "Maven", "Fabric"],
    repo: "https://github.com/ItzjustElias/FastMathMod",
    logo: "/images/projects/fastMath_LOGO.png",
    archived: true,
  },
  {
    id: "netherportal",
    title: "Nether Portal Coords",
    pkg: "mc",
    frame: "NetherPortalCoords",
    ext: "java",
    year: "2024",
    role: "Developer",
    context: "Minecraft Fabric mod",
    summary: "Works out where to build a Nether portal, from your position or from chat input.",
    body: [
      "No more doing 8:1 arithmetic by hand. The mod calculates the matching Overworld and Nether coordinates and can send them to chat or show them in an overlay.",
    ],
    stack: ["Java", "Fabric", "Minecraft mod"],
    repo: "https://github.com/ItzjustElias/NetherPortalCoordsMOD-1.20.4",
    logo: "/images/projects/NetherMod_LOGO.png",
  },
  {
    id: "slabbed",
    title: "Slabbed",
    pkg: "mc",
    frame: "Slabbed",
    ext: "java",
    year: "2024",
    role: "Developer",
    context: "Minecraft mod",
    summary: "Extra slab mechanics and building options.",
    body: [
      "Made for builders who want more depth from vanilla-style play. Slabbed adds placement rules and extra slab combinations.",
    ],
    stack: ["Java", "Minecraft mod"],
    repo: "https://github.com/ItzjustElias/slabbed",
    logo: "/images/projects/SlabbedMod_LOGO.png",
  },
  {
    id: "discordbot",
    title: "Discord Bot Toolkit",
    pkg: "node",
    frame: "DiscordBotToolkit",
    ext: "js",
    year: "2023",
    role: "Developer",
    context: "Discord bot",
    summary: "Ready-made Discord bot commands for Node.js.",
    body: [
      "A modular collection for discord.js developers: premade commands for moderation, utilities and small interactive games that drop straight into a server.",
    ],
    stack: ["JavaScript", "Node.js", "Discord.js"],
    repo: "https://github.com/ItzjustElias/discord-bot-commands",
  },
  {
    id: "ytdownloader",
    title: "YT Flask Downloader",
    pkg: "flask",
    frame: "YtDownloader",
    ext: "py",
    year: "2023",
    role: "Developer",
    context: "Python web tool",
    summary: "A small Flask app that converts YouTube videos to MP3 or MP4.",
    body: [
      "Self-hosted, built with Python and Flask on top of pytube. Downloading and converting happen on your own machine, without ads or slow third-party sites.",
    ],
    stack: ["Python", "Flask", "YouTube"],
    repo: "https://github.com/ItzjustElias/YouTube-Flask-Downloader",
  },
  {
    // Unlisted. Reached by typing "loeka" on the home page. Text kept as written.
    id: "theone",
    title: "LOEKA",
    pkg: "heart",
    frame: "Loeka",
    ext: "love",
    year: "∞",
    role: "The One",
    context: "Special Edition Instance",
    summary:
      "Geen code of design kan beschrijven hoe speciaal je bent. En ook hoe mooi je bent! Bedankt om er altijd te zijn.",
    body: [
      "Dit project draait niet op servers of compilers, maar zit diep verankerd in het hart. Een digitale ode aan iemand die alles net dat tikkeltje mooier maakt.",
    ],
    stack: ["Love", "Always", "Red", "Secret"],
    listed: false,
    lang: "nl",
  },
];

export const LISTED = PROJECTS.filter((p) => p.listed !== false);
export const byId = (id: string) => PROJECTS.find((p) => p.id === id);

export const GITHUB_COMMITS = 1_240;
export const MINECRAFT_DOWNLOADS = 458_717 + 3_300 + 122_000;

export const SYSTEM: [string, string][] = [
  ["Name", "Elias Bloem"],
  ["Location", "Belgium"],
  ["Availability", "Working on something big..."],
  ["Languages", "Java, TypeScript, JavaScript, Python, Bash"],
  ["Frameworks", "Next.js, Node.js, Three.js"],
  ["Tooling", "Docker, GitHub, VS Code"],
];

export const UPTIME: { when: string; what: string; detail: string }[] = [
  {
    when: "Now",
    what: "Student Developer",
    detail: "My own projects.",
  },
  {
    when: "2024",
    what: "Fast Math, Minecraft Fabric mod",
    detail: "Lead developer. Performance-focused math optimizations.",
  },
  {
    when: "Since 2023",
    what: "HOGENT, Ghent",
    detail: "Studying applied informatics.",
  },
];

export const LINKS = {
  email: "elias.bloem@telenet.be",
  github: { label: "github.com/ItzjustElias", href: "https://github.com/ItzjustElias" },
  linkedin: {
    label: "linkedin.com/in/elias-bloem-048470267",
    href: "https://be.linkedin.com/in/elias-bloem-048470267",
  },
  instagram: { label: "instagram.com/bloemelias", href: "https://www.instagram.com/bloemelias/" },
  cv: "/CV_ELIAS_BLOEM.pdf",
};
