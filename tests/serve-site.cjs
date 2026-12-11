const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { resolve, sep } = require("node:path");

const site = resolve(__dirname, "../site");
const basePath = "/godot-tutorial/";
const contentTypes = new Map([
  ["html", "text/html; charset=utf-8"],
  ["css", "text/css; charset=utf-8"],
  ["js", "text/javascript; charset=utf-8"],
  ["json", "application/json; charset=utf-8"],
  ["svg", "image/svg+xml"],
]);

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, "http://localhost");
    if (!pathname.startsWith(basePath)) {
      response.writeHead(404).end();
      return;
    }

    const relativePath = decodeURIComponent(pathname.slice(basePath.length));
    const file = resolve(site, relativePath.endsWith("/") || !relativePath
      ? `${relativePath}index.html`
      : relativePath);
    if (!file.startsWith(`${site}${sep}`)) {
      response.writeHead(404).end();
      return;
    }

    const contents = await readFile(file);
    const extension = file.split(".").pop();
    response.writeHead(200, { "Content-Type": contentTypes.get(extension) || "application/octet-stream" });
    response.end(contents);
  } catch {
    response.writeHead(404).end();
  }
}).listen(4173, "127.0.0.1");
