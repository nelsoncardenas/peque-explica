import path from "node:path";
import { runQa } from "./remotion_cli.mjs";

function parseArgs(argv) {
  const args = {
    templateDir: process.cwd(),
    manifestPath: null,
    qaDir: null,
    browserExecutable: null,
    noSystemBrowser: false,
  };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--template-dir" && argv[i + 1]) {
      args.templateDir = path.resolve(argv[++i]);
    } else if (argv[i] === "--manifest" && argv[i + 1]) {
      args.manifestPath = argv[++i];
    } else if (argv[i] === "--qa-dir" && argv[i + 1]) {
      args.qaDir = argv[++i];
    } else if (argv[i] === "--browser-executable" && argv[i + 1]) {
      args.browserExecutable = argv[++i];
    } else if (argv[i] === "--no-system-browser") {
      args.noSystemBrowser = true;
    }
  }
  return args;
}

runQa(parseArgs(process.argv.slice(2)));
