import { constants, copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = fileURLToPath(new URL("../public/audio/", import.meta.url));
const packs = readdirSync(new URL("../audio-packs/", import.meta.url))
  .filter((name) => /^audio-\d+\.tar\.gz$/.test(name))
  .sort();

if (!packs.length) throw new Error("Không tìm thấy gói âm thanh MathLex.");

mkdirSync(output, { recursive: true });
const staged = mkdtempSync(join(tmpdir(), "mathlex-audio-"));
try {
  for (const pack of packs) {
    const result = spawnSync("tar", ["-xzf", `audio-packs/${pack}`, "-C", staged], { cwd: root, encoding: "utf8" });
    if (result.error || result.status !== 0) {
      throw new Error(`Không thể giải nén ${pack}: ${result.error?.message ?? result.stderr}`);
    }
  }
  for (const name of readdirSync(staged)) {
    try {
      copyFileSync(join(staged, name), join(output, name), constants.COPYFILE_EXCL);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
  }
} finally {
  rmSync(staged, { recursive: true, force: true });
}

const tracks = readdirSync(output).filter((name) => name.endsWith(".mp3"));
console.log(`MathLex đã chuẩn bị ${tracks.length} tệp MP3.`);
