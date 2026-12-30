import http from "node:http";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ICON_ROLES, DEFAULT_THEME } from "./roles.mjs";

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_DIR = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(REPO_DIR, "occasions.json");
const PORT = Number(process.env.PORT) || 4101;
const IMAGE_RE = /\.(png|jpe?g|webp|gif|svg|avif)$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const IGNORED_DIRS = new Set([".git", "studio", "node_modules", "general"]);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

function slugify(value) {
  return String(value || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function safeFolderName(value) {
  const cleaned = String(value || "").trim().replace(/[\\/\0:*?"<>|]/g, "");
  if (!cleaned || cleaned === "." || cleaned === ".." || IGNORED_DIRS.has(cleaned.toLowerCase())) {
    throw new Error("Invalid folder name");
  }
  return cleaned;
}

function resolveInsideRepo(...segments) {
  const full = path.resolve(REPO_DIR, ...segments);
  if (full !== REPO_DIR && !full.startsWith(REPO_DIR + path.sep)) {
    throw new Error("Path escapes repository");
  }
  return full;
}

function stemOf(filename) {
  return filename.replace(IMAGE_RE, "").toLowerCase();
}

async function scanFolderIcons(folderName) {
  let entries = [];
  try {
    entries = await readdir(resolveInsideRepo(folderName), { withFileTypes: true });
  } catch {
    return { icons: {}, backgroundImage: "" };
  }
  const files = entries.filter(e => e.isFile() && IMAGE_RE.test(e.name)).map(e => e.name);
  const icons = {};
  for (const { role, preferred } of ICON_ROLES) {
    const match =
      files.find(f => f === role) ||
      files.find(f => f === preferred) ||
      files.find(f => stemOf(f) === stemOf(role)) ||
      files.find(f => stemOf(f) === stemOf(preferred));
    if (match) icons[role] = match;
  }
  const bg = files.find(f => /^background-image\./i.test(f)) || "";
  return { icons, backgroundImage: bg };
}

async function readManifest() {
  try {
    const raw = await readFile(MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.occasions)) return parsed;
  } catch {}
  return { version: 1, updatedAt: new Date().toISOString(), occasions: [] };
}

async function writeManifest(manifest) {
  const next = {
    version: 1,
    updatedAt: new Date().toISOString(),
    occasions: manifest.occasions,
  };
  await writeFile(MANIFEST_PATH, JSON.stringify(next, null, 2) + "\n", "utf8");
  return next;
}

async function hydrateOccasions() {
  const manifest = await readManifest();
  const occasions = [];
  for (const item of manifest.occasions) {
    const scanned = await scanFolderIcons(item.folder);
    const mergedIcons = { ...scanned.icons };
    // Preserve explicit icon filenames if they still exist on disk
    for (const [role, fname] of Object.entries(item.icons || {})) {
      try {
        const info = await stat(resolveInsideRepo(item.folder, fname));
        if (info.isFile()) mergedIcons[role] = fname;
      } catch {}
    }
    const theme = { ...DEFAULT_THEME, ...(item.theme || {}) };
    if (!theme.backgroundImage && scanned.backgroundImage) theme.backgroundImage = scanned.backgroundImage;
    if (theme.backgroundImage) {
      try {
        const info = await stat(resolveInsideRepo(item.folder, theme.backgroundImage));
        if (!info.isFile()) theme.backgroundImage = scanned.backgroundImage;
      } catch {
        theme.backgroundImage = scanned.backgroundImage;
      }
    }
    occasions.push({
      id: item.id,
      name: item.name || item.id,
      folder: item.folder,
      startDate: item.startDate,
      endDate: item.endDate || item.startDate,
      repeatYearly: Boolean(item.repeatYearly),
      theme,
      icons: mergedIcons,
    });
  }
  return occasions;
}

async function gitInfo() {
  try {
    const [{ stdout: status }, { stdout: remote }, { stdout: branch }] = await Promise.all([
      execFileAsync("git", ["status", "--short"], { cwd: REPO_DIR }),
      execFileAsync("git", ["remote", "get-url", "origin"], { cwd: REPO_DIR }).catch(() => ({ stdout: "" })),
      execFileAsync("git", ["branch", "--show-current"], { cwd: REPO_DIR }).catch(() => ({ stdout: "main" })),
    ]);
    const lines = status.split(/\r?\n/).filter(Boolean);
    return { branch: branch.trim() || "main", remote: remote.trim(), changes: lines };
  } catch (error) {
    return { branch: "main", remote: "", changes: [], error: error.message };
  }
}

async function readBody(req, limitBytes = 25 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limitBytes) throw Object.assign(new Error("Upload too large (max 25 MB)"), { status: 413 });
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
    const pathname = decodeURIComponent(url.pathname);

    if (req.method === "GET" && (pathname === "/" || pathname === "/index.html")) {
      const html = await readFile(path.join(__dirname, "index.html"), "utf8");
      res.writeHead(200, { "Content-Type": MIME[".html"], "Cache-Control": "no-store" });
      res.end(html);
      return;
    }

    if (req.method === "GET" && pathname === "/api/state") {
      const [occasions, git] = await Promise.all([hydrateOccasions(), gitInfo()]);
      return sendJson(res, 200, {
        repoDir: REPO_DIR,
        roles: ICON_ROLES,
        defaultTheme: DEFAULT_THEME,
        occasions,
        git,
      });
    }

    if (req.method === "GET" && pathname.startsWith("/asset/")) {
      const rel = pathname.slice("/asset/".length);
      const full = resolveInsideRepo(rel);
      const ext = path.extname(full).toLowerCase();
      if (!IMAGE_RE.test(ext)) return sendJson(res, 403, { error: "Unsupported asset type" });
      const bytes = await readFile(full);
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream", "Cache-Control": "no-store" });
      res.end(bytes);
      return;
    }

    if (req.method === "POST" && pathname === "/api/occasions") {
      const body = JSON.parse((await readBody(req, 2 * 1024 * 1024)).toString("utf8"));
      const name = String(body.name || "").trim();
      const id = slugify(body.id || name);
      if (!name || !id) return sendJson(res, 400, { error: "Occasion name is required" });
      const folder = safeFolderName(body.folder || id);
      const startDate = String(body.startDate || "").trim();
      const endDate = String(body.endDate || startDate).trim();
      if ((startDate && !DATE_RE.test(startDate)) || (endDate && !DATE_RE.test(endDate)) || (!startDate && endDate)) {
        return sendJson(res, 400, { error: "Start and end dates must use YYYY-MM-DD (or both be blank for manual themes)" });
      }
      if (startDate && endDate && !body.repeatYearly && endDate < startDate) {
        return sendJson(res, 400, { error: "End date must be on or after start date" });
      }
      await mkdir(resolveInsideRepo(folder), { recursive: true });
      const manifest = await readManifest();
      const existingIndex = manifest.occasions.findIndex(item => item.id === id || item.id === body.previousId);
      const previous = existingIndex >= 0 ? manifest.occasions[existingIndex] : null;
      const scanned = await scanFolderIcons(folder);
      const nextItem = {
        id,
        name,
        folder,
        startDate,
        endDate,
        repeatYearly: Boolean(body.repeatYearly),
        theme: { ...DEFAULT_THEME, ...(previous?.theme || {}), ...(body.theme || {}) },
        icons: { ...scanned.icons, ...(previous?.icons || {}), ...(body.icons || {}) },
      };
      if (existingIndex >= 0) manifest.occasions[existingIndex] = nextItem;
      else manifest.occasions.push(nextItem);
      await writeManifest(manifest);
      const [occasions, git] = await Promise.all([hydrateOccasions(), gitInfo()]);
      return sendJson(res, 200, { occasion: occasions.find(o => o.id === id), occasions, git });
    }

    const occMatch = pathname.match(/^\/api\/occasions\/([^/]+)$/);
    if (req.method === "DELETE" && occMatch) {
      const id = occMatch[1];
      const deleteFolder = url.searchParams.get("deleteFolder") === "1";
      const manifest = await readManifest();
      const item = manifest.occasions.find(o => o.id === id);
      if (!item) return sendJson(res, 404, { error: "Occasion not found" });
      manifest.occasions = manifest.occasions.filter(o => o.id !== id);
      await writeManifest(manifest);
      if (deleteFolder && item.folder && !IGNORED_DIRS.has(item.folder.toLowerCase())) {
        await rm(resolveInsideRepo(item.folder), { recursive: true, force: true });
      }
      const [occasions, git] = await Promise.all([hydrateOccasions(), gitInfo()]);
      return sendJson(res, 200, { occasions, git });
    }

    const iconMatch = pathname.match(/^\/api\/occasions\/([^/]+)\/icon$/);
    if (iconMatch && req.method === "POST") {
      const id = iconMatch[1];
      const role = url.searchParams.get("role") || "";
      const originalName = url.searchParams.get("filename") || role;
      if (!ICON_ROLES.some(r => r.role === role)) return sendJson(res, 400, { error: "Unknown icon role" });
      const ext = path.extname(originalName).toLowerCase() || path.extname(role).toLowerCase();
      if (!IMAGE_RE.test(ext)) return sendJson(res, 400, { error: "Unsupported image format (use png, webp, jpg, gif, svg, avif)" });
      const manifest = await readManifest();
      const item = manifest.occasions.find(o => o.id === id);
      if (!item) return sendJson(res, 404, { error: "Save the occasion first before uploading icons" });
      const bytes = await readBody(req);
      if (!bytes.length) return sendJson(res, 400, { error: "Empty file" });
      const folderPath = resolveInsideRepo(item.folder);
      await mkdir(folderPath, { recursive: true });
      const stem = role.replace(IMAGE_RE, "");
      const targetName = stem + ext;
      // Remove previous file mapped to this role if filename differs
      const prevFile = item.icons?.[role];
      if (prevFile && prevFile !== targetName) {
        await rm(resolveInsideRepo(item.folder, prevFile), { force: true }).catch(() => {});
      }
      await writeFile(resolveInsideRepo(item.folder, targetName), bytes);
      item.icons = { ...(item.icons || {}), [role]: targetName };
      await writeManifest(manifest);
      const [occasions, git] = await Promise.all([hydrateOccasions(), gitInfo()]);
      return sendJson(res, 200, { role, filename: targetName, occasion: occasions.find(o => o.id === id), occasions, git });
    }

    if (iconMatch && req.method === "DELETE") {
      const id = iconMatch[1];
      const role = url.searchParams.get("role") || "";
      const manifest = await readManifest();
      const item = manifest.occasions.find(o => o.id === id);
      if (!item) return sendJson(res, 404, { error: "Occasion not found" });
      const current = item.icons?.[role];
      if (current) {
        await rm(resolveInsideRepo(item.folder, current), { force: true }).catch(() => {});
        delete item.icons[role];
      }
      await writeManifest(manifest);
      const [occasions, git] = await Promise.all([hydrateOccasions(), gitInfo()]);
      return sendJson(res, 200, { occasion: occasions.find(o => o.id === id), occasions, git });
    }

    const bgMatch = pathname.match(/^\/api\/occasions\/([^/]+)\/background$/);
    if (bgMatch && req.method === "POST") {
      const id = bgMatch[1];
      const originalName = url.searchParams.get("filename") || "background-image.webp";
      const ext = path.extname(originalName).toLowerCase() || ".webp";
      if (!IMAGE_RE.test(ext)) return sendJson(res, 400, { error: "Unsupported background image format" });
      const manifest = await readManifest();
      const item = manifest.occasions.find(o => o.id === id);
      if (!item) return sendJson(res, 404, { error: "Occasion not found" });
      const bytes = await readBody(req);
      if (!bytes.length) return sendJson(res, 400, { error: "Empty file" });
      await mkdir(resolveInsideRepo(item.folder), { recursive: true });
      const prev = item.theme?.backgroundImage;
      const targetName = "background-image" + ext;
      if (prev && prev !== targetName) await rm(resolveInsideRepo(item.folder, prev), { force: true }).catch(() => {});
      await writeFile(resolveInsideRepo(item.folder, targetName), bytes);
      item.theme = { ...DEFAULT_THEME, ...(item.theme || {}), backgroundImage: targetName };
      await writeManifest(manifest);
      const [occasions, git] = await Promise.all([hydrateOccasions(), gitInfo()]);
      return sendJson(res, 200, { filename: targetName, occasion: occasions.find(o => o.id === id), occasions, git });
    }

    if (bgMatch && req.method === "DELETE") {
      const id = bgMatch[1];
      const manifest = await readManifest();
      const item = manifest.occasions.find(o => o.id === id);
      if (!item) return sendJson(res, 404, { error: "Occasion not found" });
      if (item.theme?.backgroundImage) {
        await rm(resolveInsideRepo(item.folder, item.theme.backgroundImage), { force: true }).catch(() => {});
        item.theme.backgroundImage = "";
      }
      await writeManifest(manifest);
      const [occasions, git] = await Promise.all([hydrateOccasions(), gitInfo()]);
      return sendJson(res, 200, { occasion: occasions.find(o => o.id === id), occasions, git });
    }

    if (req.method === "POST" && pathname === "/api/git/push") {
      const body = JSON.parse((await readBody(req, 64 * 1024)).toString("utf8") || "{}");
      const message = String(body.message || "Update occasions, icons and themes via Icon Studio").trim();
      await execFileAsync("git", ["add", "-A"], { cwd: REPO_DIR });
      const { stdout: staged } = await execFileAsync("git", ["diff", "--cached", "--name-only"], { cwd: REPO_DIR });
      let commitOut = "No new changes to commit.";
      if (staged.trim()) {
        const resCommit = await execFileAsync("git", ["commit", "-m", message], { cwd: REPO_DIR });
        commitOut = (resCommit.stdout || resCommit.stderr || "").trim();
      }
      const resPush = await execFileAsync("git", ["push", "origin", "HEAD"], { cwd: REPO_DIR });
      const git = await gitInfo();
      return sendJson(res, 200, {
        ok: true,
        commit: commitOut,
        push: (resPush.stdout || resPush.stderr || "Pushed to GitHub").trim(),
        git,
      });
    }

    sendJson(res, 404, { error: "Not found" });
  } catch (error) {
    sendJson(res, error.status || 500, { error: error.message || "Server error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Mr. Bean Icon & Theme Studio running at http://localhost:${PORT}`);
  console.log(`Repository: ${REPO_DIR}`);
});
