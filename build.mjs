import { cpSync, existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const root = process.cwd();
const distDir = join(root, "dist");

if (existsSync(distDir)) {
  rmSync(distDir, { recursive: true, force: true });
}
mkdirSync(distDir, { recursive: true });

const entries = ["index.html", "assets"];
for (const entry of entries) {
  const src = join(root, entry);
  if (!existsSync(src)) {
    throw new Error(`Missing required file or directory: ${entry}`);
  }
  cpSync(src, join(distDir, entry), { recursive: true });
}

const indexSizeKb = (statSync(join(distDir, "index.html")).size / 1024).toFixed(1);
const portraitSizeKb = (statSync(join(distDir, "assets", "portrait.jpg")).size / 1024).toFixed(1);

console.log(`Build complete -> ${resolve(distDir)}`);
console.log(`  dist/index.html         ${indexSizeKb} KB`);
console.log(`  dist/assets/portrait.jpg ${portraitSizeKb} KB`);
