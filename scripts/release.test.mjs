import assert from "node:assert/strict";
import { test } from "node:test";
import { parseSums, personalFiles } from "./release.mjs";

const hash = "a".repeat(64);
const asset = (name, extra) => ({ name, size: 1, browser_download_url: `https://example.test/${name}`, ...extra });

test("checksum lines in text and binary mode, anything else ignored", () => {
  const sums = parseSums(`${hash}  one.exe\r\n${hash.toUpperCase()} *two.zip\nnot a line\n`);
  assert.deepEqual([...sums], [["one.exe", hash], ["two.zip", hash]]);
});

test("only the personal edition is offered", () => {
  const names = ["RepoMemo-Personal_1.0.0_x64-setup.exe", "RepoMemo_1.0.0_x64-setup.exe", "RepoMemo-Personal_1.0.0_x64-setup.exe.sig"];
  const files = personalFiles(names.map((name) => asset(name)), new Map(names.map((name) => [name, hash])));
  assert.deepEqual(files.map((file) => [file.name, file.os]), [[names[0], "windows"]]);
});

test("a file without a checksum, or with another digest, stops the run", () => {
  const name = "RepoMemo-Personal_1.0.0_x64-portable.zip";
  assert.throws(() => personalFiles([asset(name)], new Map()), /no line/);
  assert.throws(() => personalFiles([asset(name, { digest: `sha256:${"b".repeat(64)}` })], new Map([[name, hash]])), /does not match/);
});
