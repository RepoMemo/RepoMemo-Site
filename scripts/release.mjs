// Writes src/release.json from the newest published GitHub release of RepoMemo: its version, the personal
// edition's files and their SHA-256. Run before the site is built. A file without a checksum fails the run,
// so the last good site stays up.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const REPO = process.env.REPOMEMO_REPO || "winksen/RepoMemo";

const SYSTEMS = [
  [/_x64-setup\.exe$/, "windows", "Installer, 64-bit"],
  [/_x64-portable\.zip$/, "windows", "Portable zip, 64-bit"],
  [/\.dmg$/, "macos", "Disk image"],
  [/\.AppImage$/, "linux", "AppImage, 64-bit"],
  [/\.deb$/, "linux", "Debian package, 64-bit"],
];

export function parseSums(text) {
  const sums = new Map();
  for (const line of text.split("\n")) {
    const match = /^([0-9a-f]{64}) [ *](.+?)\r?$/i.exec(line);
    if (match) sums.set(match[2], match[1].toLowerCase());
  }
  return sums;
}

export function personalFiles(assets, sums) {
  return assets.flatMap((asset) => {
    const system = asset.name.startsWith("RepoMemo-Personal_") && SYSTEMS.find(([pattern]) => pattern.test(asset.name));
    if (!system) return [];
    const sha256 = sums.get(asset.name);
    if (!sha256) throw new Error(`${asset.name} has no line in SHA256SUMS`);
    // GitHub's own digest of the upload, when it gives one, has to agree.
    if (asset.digest && asset.digest !== `sha256:${sha256}`) throw new Error(`${asset.name} does not match its checksum`);
    return [{ name: asset.name, os: system[1], label: system[2], size: asset.size, url: asset.browser_download_url, sha256 }];
  });
}

async function get(url, headers = {}) {
  const response = await fetch(url, { headers: { "User-Agent": "repomemo-site", ...headers } });
  if (!response.ok && response.status !== 404) throw new Error(`${url}: ${response.status}`);
  return response;
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  // "latest" leaves out drafts and pre-releases; 404 means nothing is published.
  const response = await get(`https://api.github.com/repos/${REPO}/releases/latest`, token ? { Authorization: `Bearer ${token}` } : {});
  let data = { repo: REPO, release: null };
  if (response.ok) {
    const release = await response.json();
    // The owner and name as GitHub has them now, so a moved repository is followed.
    const repo = new URL(release.html_url).pathname.split("/").slice(1, 3).join("/");
    const sumsAsset = release.assets.find((asset) => asset.name === "SHA256SUMS");
    let text = "";
    if (sumsAsset) {
      const sumsResponse = await get(sumsAsset.browser_download_url);
      if (!sumsResponse.ok) throw new Error("SHA256SUMS could not be read");
      text = await sumsResponse.text();
    }
    const files = personalFiles(release.assets, parseSums(text));
    data = {
      repo,
      release: files.length
        ? {
            version: release.tag_name.replace(/^(RM-V|v)/, ""),
            date: release.published_at,
            url: release.html_url,
            sumsUrl: sumsAsset.browser_download_url,
            files,
          }
        : null,
    };
  }
  writeFileSync(new URL("../src/release.json", import.meta.url), `${JSON.stringify(data, null, 2)}\n`);
  console.log(data.release ? `${data.release.version}: ${data.release.files.length} files` : "no downloadable release");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
