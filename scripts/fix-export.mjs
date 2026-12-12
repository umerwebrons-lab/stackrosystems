// Next's static export writes segment prefetch files as `__next.<seg>/__PAGE__.txt`,
// but the client requests the flattened name `__next.<seg>.__PAGE__.txt`. Static hosts
// (GitHub Pages) have no rewrite for that, so write the flattened copies alongside.
import { readdirSync, statSync, copyFileSync } from "node:fs";
import { join } from "node:path";

let n = 0;
function flatten(dir, prefix, outDir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) flatten(p, `${prefix}.${name}`, outDir);
    else { copyFileSync(p, join(outDir, `${prefix}.${name}`)); n++; }
  }
}
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(p, name, dir);
    else if (name !== "_next") walk(p);
  }
}
walk("out");
console.log(`fix-export: wrote ${n} flattened prefetch files`);
