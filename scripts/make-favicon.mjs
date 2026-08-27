import pngToIco from "png-to-ico";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const buf = await pngToIco([
  path.join(root, "public/icon-32.png"),
  path.join(root, "public/icon-48.png"),
]);
fs.writeFileSync(path.join(root, "src/app/favicon.ico"), buf);
fs.writeFileSync(path.join(root, "public/favicon.ico"), buf);
console.log("favicon.ico", buf.length, "bytes");
