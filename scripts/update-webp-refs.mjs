import fs from "fs";
import path from "path";

const files = [
  "src/data/products.ts",
  "src/components/home/HomeCollectionPackery.tsx",
  "src/pages/Collections.tsx",
  "src/components/home/HomeLookbook.tsx",
  "scripts/catalog.json",
];

const re = /(\/products\/[^"']+)\.(jpg|jpeg|png)/gi;

for (const f of files) {
  if (!fs.existsSync(f)) {
    console.log("skip", f);
    continue;
  }
  const t = fs.readFileSync(f, "utf8");
  const n = t.replace(re, "$1.webp");
  if (n !== t) {
    fs.writeFileSync(f, n);
    console.log("updated", f);
  } else {
    console.log("no change", f);
  }
}

const products = fs.readFileSync("src/data/products.ts", "utf8");
console.log(
  "products.ts jpg refs:",
  (products.match(/\/products\/[^"]+\.jpg/gi) || []).length,
  "webp refs:",
  (products.match(/\/products\/[^"]+\.webp/gi) || []).length,
);

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

const all = walk("public/products");
console.log(
  "public files:",
  all.length,
  "webp:",
  all.filter((f) => f.endsWith(".webp")).length,
  "jpg left:",
  all.filter((f) => /\.jpe?g$/i.test(f)).length,
);
