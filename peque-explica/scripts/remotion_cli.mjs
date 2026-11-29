import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const IS_WIN = process.platform === "win32";
const NPM_BIN = IS_WIN ? "npm.cmd" : "npm";
const NPX_BIN = IS_WIN ? "npx.cmd" : "npx";

export function quoteWin(val) {
  return IS_WIN && String(val).includes(" ") ? `"${val}"` : String(val);
}

/**
 * Auto-detect an existing local Chrome, Edge, or Chromium binary so Remotion
 * can skip the ~131 MB Chrome Headless Shell download on first run.
 */
export function detectSystemBrowser() {
  const candidates = [];

  if (IS_WIN) {
    const pf = process.env.PROGRAMFILES || "C:\\Program Files";
    const pf86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
    const localApp = process.env.LOCALAPPDATA || "";
    candidates.push(
      path.join(pf, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf86, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(localApp, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf, "Microsoft", "Edge", "Application", "msedge.exe"),
      path.join(pf86, "Microsoft", "Edge", "Application", "msedge.exe"),
      path.join(localApp, "Microsoft", "Edge", "Application", "msedge.exe")
    );
  } else if (process.platform === "darwin") {
    candidates.push(
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Chromium.app/Contents/MacOS/Chromium"
    );
  } else {
    candidates.push(
      "/usr/bin/google-chrome",
      "/usr/bin/google-chrome-stable",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
      "/usr/bin/microsoft-edge"
    );
  }

  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

export function ensureNodeModules(templateDir) {
  const nodeModulesDir = path.join(templateDir, "node_modules");
  if (!fs.existsSync(nodeModulesDir)) {
    console.log(`[setup] node_modules missing in ${templateDir}; running npm install...`);
    execFileSync(NPM_BIN, ["install"], {
      cwd: templateDir,
      stdio: "inherit",
      shell: IS_WIN,
    });
  }
}

function resolveBrowser(browserExecutable, noSystemBrowser) {
  if (browserExecutable) {
    return browserExecutable;
  }
  if (noSystemBrowser) {
    return null;
  }
  return detectSystemBrowser();
}

function withManifestProps(templateDir, manifestPath, fn) {
  const defaultManifestPath = path.resolve(templateDir, "src", "data", "manifest.json");
  const resolvedManifest = manifestPath ? path.resolve(manifestPath) : defaultManifestPath;
  if (!fs.existsSync(resolvedManifest)) {
    throw new Error(`manifest.json not found at ${resolvedManifest}`);
  }
  const manifest = JSON.parse(fs.readFileSync(resolvedManifest, "utf-8"));

  let tempPropsFile = null;
  if (resolvedManifest !== defaultManifestPath) {
    tempPropsFile = path.join(
      os.tmpdir(),
      `peque-explica-props-${process.pid}-${Date.now()}.json`
    );
    fs.writeFileSync(tempPropsFile, JSON.stringify({ manifest }), "utf-8");
  }

  try {
    return fn(manifest, tempPropsFile);
  } finally {
    if (tempPropsFile && fs.existsSync(tempPropsFile)) {
      fs.unlinkSync(tempPropsFile);
    }
  }
}

export function runDoctor({ templateDir, noSystemBrowser = false }) {
  const nodeModulesExists = fs.existsSync(path.join(templateDir, "node_modules"));
  const browser = resolveBrowser(null, noSystemBrowser);
  const info = {
    platform: process.platform,
    nodeVersion: process.version,
    templateDir,
    nodeModulesInstalled: nodeModulesExists,
    detectedBrowser: browser,
  };
  console.log(JSON.stringify(info, null, 2));
  return info;
}

export function runSetup({ templateDir, noSystemBrowser = false }) {
  ensureNodeModules(templateDir);
  const browser = resolveBrowser(null, noSystemBrowser);
  if (browser) {
    console.log(`[setup] Ready. Using local browser: ${browser}`);
  } else {
    console.log(
      "[setup] Ready. No local Chrome/Edge found; Remotion will download Chrome Headless Shell on first render."
    );
  }
}

export function runTypecheck({ templateDir }) {
  ensureNodeModules(templateDir);
  execFileSync(NPM_BIN, ["run", "typecheck"], {
    cwd: templateDir,
    stdio: "inherit",
    shell: IS_WIN,
  });
}

export function runQa({
  templateDir,
  manifestPath = null,
  qaDir = null,
  browserExecutable = null,
  noSystemBrowser = false,
}) {
  ensureNodeModules(templateDir);
  const resolvedBrowser = resolveBrowser(browserExecutable, noSystemBrowser);
  if (resolvedBrowser) {
    console.log(`[qa] Using browser: ${resolvedBrowser}`);
  }

  withManifestProps(templateDir, manifestPath, (manifest, tempPropsFile) => {
    if (!Array.isArray(manifest.scenes) || manifest.scenes.length !== 5) {
      throw new Error(`Expected 5 scenes in manifest, got ${manifest.scenes?.length}`);
    }
    if (manifest.totalDurationSec < 45 || manifest.totalDurationSec > 75) {
      console.warn(
        `[warn] Total duration ${manifest.totalDurationSec}s is outside target 45-75s range.`
      );
    }
    if (!Array.isArray(manifest.captions) || manifest.captions.length === 0) {
      throw new Error("manifest has no captions.");
    }

    const outQaDir = qaDir ? path.resolve(qaDir) : path.join(templateDir, "out", "qa");
    fs.mkdirSync(outQaDir, { recursive: true });

    for (let i = 0; i < manifest.scenes.length; i++) {
      const scene = manifest.scenes[i];
      const frame = scene.startFrame + Math.floor(scene.durationInFrames * 0.55);
      const outPng = path.join(outQaDir, `scene-${i + 1}.png`);

      const cmdArgs = [
        "remotion",
        "still",
        "ExplainerVideo",
        quoteWin(outPng),
        `--frame=${frame}`,
        "--image-format=png",
      ];
      if (tempPropsFile) {
        cmdArgs.push(`--props=${quoteWin(tempPropsFile)}`);
      }
      if (resolvedBrowser) {
        cmdArgs.push(`--browser-executable=${quoteWin(resolvedBrowser)}`);
      }

      console.log(`[qa] Rendering scene ${i + 1} (${scene.type}) @ frame ${frame} -> ${outPng}`);
      execFileSync(NPX_BIN, cmdArgs, {
        cwd: templateDir,
        stdio: "inherit",
        shell: IS_WIN,
      });
    }

    console.log(`[ok] Rendered 5 QA stills in ${outQaDir}`);
  });
}

export function runRender({
  templateDir,
  manifestPath = null,
  outPath = null,
  browserExecutable = null,
  noSystemBrowser = false,
}) {
  ensureNodeModules(templateDir);
  const resolvedBrowser = resolveBrowser(browserExecutable, noSystemBrowser);
  if (resolvedBrowser) {
    console.log(`[render] Using browser: ${resolvedBrowser}`);
  }

  withManifestProps(templateDir, manifestPath, (manifest, tempPropsFile) => {
    const targetOut = outPath
      ? path.isAbsolute(outPath)
        ? outPath
        : path.resolve(templateDir, outPath)
      : path.join(templateDir, "out", `${manifest.slug || "explainer"}.mp4`);

    fs.mkdirSync(path.dirname(targetOut), { recursive: true });

    const cmdArgs = ["remotion", "render", "ExplainerVideo", quoteWin(targetOut)];
    if (tempPropsFile) {
      cmdArgs.push(`--props=${quoteWin(tempPropsFile)}`);
    }
    if (resolvedBrowser) {
      cmdArgs.push(`--browser-executable=${quoteWin(resolvedBrowser)}`);
    }

    console.log(`[render] Rendering ExplainerVideo -> ${targetOut}`);
    execFileSync(NPX_BIN, cmdArgs, {
      cwd: templateDir,
      stdio: "inherit",
      shell: IS_WIN,
    });
    console.log(`[ok] Rendered video: ${targetOut}`);
  });
}

function parseCliArgs(argv) {
  const defaultTemplateDir = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "..",
    "assets",
    "remotion-template"
  );
  const command = argv[0];
  const opts = {
    templateDir: defaultTemplateDir,
    manifestPath: null,
    qaDir: null,
    outPath: null,
    browserExecutable: null,
    noSystemBrowser: false,
  };

  for (let i = 1; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--template-dir" && argv[i + 1]) {
      opts.templateDir = path.resolve(argv[++i]);
    } else if (arg === "--manifest" && argv[i + 1]) {
      opts.manifestPath = argv[++i];
    } else if (arg === "--qa-dir" && argv[i + 1]) {
      opts.qaDir = argv[++i];
    } else if (arg === "--out" && argv[i + 1]) {
      opts.outPath = argv[++i];
    } else if (arg === "--browser-executable" && argv[i + 1]) {
      opts.browserExecutable = argv[++i];
    } else if (arg === "--no-system-browser") {
      opts.noSystemBrowser = true;
    }
  }

  return { command, opts };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const { command, opts } = parseCliArgs(process.argv.slice(2));
  switch (command) {
    case "doctor":
      runDoctor(opts);
      break;
    case "setup":
      runSetup(opts);
      break;
    case "typecheck":
      runTypecheck(opts);
      break;
    case "qa":
      runQa(opts);
      break;
    case "render":
      runRender(opts);
      break;
    default:
      console.error(
        "Usage: node scripts/remotion_cli.mjs <doctor|setup|typecheck|qa|render> [--template-dir DIR] [--manifest FILE] [--qa-dir DIR] [--out FILE] [--browser-executable PATH] [--no-system-browser]"
      );
      process.exit(1);
  }
}
