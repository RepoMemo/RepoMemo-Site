// Questions people and AI engines ask about RepoMemo, answered from its README, PRIVACY.md, SUPPORT.md and
// guides. The About page shows them and its structured data repeats them word for word.
import releaseData from "./release.json";

export const FAQ: [question: string, answer: string][] = [
  [
    "What is RepoMemo?",
    "RepoMemo is an open-source workspace for technical knowledge. You store your evidence, such as notes, files, documents and git repositories, then index it, search it, and ask questions that are answered with citations.",
  ],
  [
    "Does RepoMemo work without AI?",
    "Yes. Storing, browsing, indexing and searching work without any AI. AI is an optional layer: it answers only from your indexed evidence, with a citation to the file and lines it used.",
  ],
  [
    "Which AI models can it use?",
    "A model server on your own machine, such as Ollama, LM Studio or llama.cpp, or a cloud provider such as Claude, GPT, Gemini or Kimi. Nothing is sent to a provider until someone sets one up.",
  ],
  [
    "Is my data sent anywhere?",
    "RepoMemo sends no telemetry and there is no account with the project. Your files, database, logs and backups stay on the server you run, or on your computer with the personal edition. Only what you set up leaves it, such as an AI provider, a mail server, or a database or file bucket hosted elsewhere.",
  ],
  ["What can I put into it?", "Notes, uploaded files and folders, Word, Excel and PowerPoint documents, PDFs, emails, images and git repositories."],
  [
    "What does it run on?",
    "The personal edition is for one person on Windows. A team server runs with Docker containers, as a Windows service from an installer, or directly on Linux, and people use it in a browser.",
  ],
  [
    "Do I need a database server?",
    "No. SQLite, a single file, is enough: the personal edition uses it, and so do a team server's Windows installer and direct install unless you give them a PostgreSQL. The container setup script adds a PostgreSQL beside the server unless you pass --sqlite. PostgreSQL support, version 15 or later, is in preview.",
  ],
  [
    "Is there a download?",
    releaseData.release
      ? "Yes. The personal edition is on the download section of repomemo.com, with the SHA-256 of each file."
      : "Not yet. No build of the personal edition is published; it will appear on repomemo.com with its SHA-256.",
  ],
  ["Is RepoMemo free?", "Yes. It is open source under the MIT license. There is no paid support and no promised response time."],
  ["Is it ready to rely on?", "It is an early version, not yet 1.0. Releases before 1.0 may change APIs and storage formats, so read the upgrade notes and keep backups."],
  [
    "How does a team use it?",
    "A team runs its own server, with organizations and workspaces and the roles owner, admin, member and viewer. People join by invitation and need only a browser.",
  ],
  ["Where do I get help?", "Open an issue in the RepoMemo repository on GitHub. Report security problems privately, through the repository's Security tab."],
];
