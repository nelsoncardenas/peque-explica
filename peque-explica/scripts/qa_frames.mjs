import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const args = {
    templateDir: process.cwd(),
    browserExecutable: null,
  };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--template-dir" && argv[i + 1]) {
      args.templateDir = path.resolve(argv[i + 1]);
      i++;
    } else if (argv[i] === "--browser-executable" && argv[i + 1]) {
      args.browserExecutable = argv[i + 1];
      i++;
    }
  }
  return args;
}

function main() {
  const { templateDir, browserExecutable } = parseArgs(process.argv.slice(2));
  const manifestPath = path.join(templateDir, "src", "data", "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`manifest.json not found at ${manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
  if (!Array.isArray(manifest.scenes) || manifest.scenes.length !== 5) {
    throw new Error(`Expected 5 scenes in manifest.json, got ${manifest.scenes?.length}`);
  }
  if (manifest.totalDurationSec < 45 || manifest.totalDurationSec > 75) {
    console.warn(
      `[warn] Total duration ${manifest.totalDurationSec}s is outside target 45-75s range.`
    );
  }
  if (!Array.isArray(manifest.captions) || manifest.captions.length === 0) {
    throw new Error("manifest.json has no captions.");
  }

  const qaDir = path.join(templateDir, "out", "qa");
  fs.mkdirSync(qaDir, { recursive: true });

  const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";
  const resolvedBrowser = browserExecutable || null;

  for (let i = 0; i < manifest.scenes.length; i++) {
    const scene = manifest.scenes[i];
    const frame = scene.startFrame + Math.floor(scene.durationInFrames * 0.55);
    const outPng = path.join(qaDir, `scene-${i + 1}.png`);

    const quoteWin = (val) =>
      process.platform === "win32" && val.includes(" ") ? `"${val}"` : val;

    const cmdArgs = [
      "remotion",
      "still",
      "ExplainerVideo",
      quoteWin(outPng),
      `--frame=${frame}`,
      "--image-format=png",
    ];
    if (resolvedBrowser) {
      cmdArgs.push(`--browser-executable=${quoteWin(resolvedBrowser)}`);
    }

    console.log(`[qa] Rendering scene ${i + 1} (${scene.type}) @ frame ${frame} -> ${outPng}`);
    execFileSync(npxBin, cmdArgs, {
      cwd: templateDir,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
  }

  console.log(`[ok] Rendered 5 QA stills in ${qaDir}`);
}

main();
