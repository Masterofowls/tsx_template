#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const SUPPORTED_TEMPLATES = new Set(["frontend", "fullstack"]);
const DEFAULT_TEMPLATE = "frontend";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templatesRoot = path.resolve(__dirname, "../templates");

function parseArgs(argv) {
  const parsed = {
    projectName: "",
    template: DEFAULT_TEMPLATE,
    install: false,
    yes: false,
  };

  const args = [...argv];
  while (args.length) {
    const arg = args.shift();
    if (!arg) continue;

    if (!parsed.projectName && !arg.startsWith("-")) {
      parsed.projectName = arg.trim();
      continue;
    }

    if (arg === "--template" || arg === "-t") {
      const value = (args.shift() || "").trim().toLowerCase();
      if (!SUPPORTED_TEMPLATES.has(value)) {
        throw new Error(
          `Invalid template "${value}". Allowed: ${[...SUPPORTED_TEMPLATES].join(", ")}.`
        );
      }
      parsed.template = value;
      continue;
    }

    if (arg === "--install" || arg === "-i") {
      parsed.install = true;
      continue;
    }

    if (arg === "--yes" || arg === "-y") {
      parsed.yes = true;
      continue;
    }

    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    }

    throw new Error(`Unknown flag: ${arg}`);
  }

  return parsed;
}

function printHelp() {
  console.log(`
Usage:
  npm create adaptive-react-template@latest my-app -- --template frontend
  bun create adaptive-react-template my-app --template fullstack

Options:
  -t, --template   frontend | fullstack   (default: frontend)
  -i, --install    install dependencies with pnpm
  -y, --yes        skip prompts
  -h, --help       show this help
`);
}

function isValidProjectName(name) {
  return /^[a-zA-Z0-9][a-zA-Z0-9-_]*$/.test(name);
}

function ensureEmptyDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir);
  if (entries.length > 0) {
    throw new Error(`Target directory is not empty: ${dir}`);
  }
}

function copyDirectory(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
      continue;
    }

    fs.copyFileSync(srcPath, destPath);
  }
}

function replaceProjectNameTokens(rootDir, projectName) {
  const files = [];
  collectFiles(rootDir, files);
  for (const filePath of files) {
    const original = fs.readFileSync(filePath, "utf8");
    const replaced = original.replaceAll("__PROJECT_NAME__", projectName);
    if (replaced !== original) {
      fs.writeFileSync(filePath, replaced, "utf8");
    }
  }
}

function collectFiles(dir, files) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, files);
      continue;
    }
    files.push(fullPath);
  }
}

function runPnpmInstall(targetDir) {
  return new Promise((resolve, reject) => {
    const proc = spawn("pnpm", ["install"], {
      cwd: targetDir,
      stdio: "inherit",
      shell: true,
    });
    proc.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`pnpm install failed with code ${code}`));
    });
  });
}

async function promptMissingValues(parsed) {
  if (parsed.projectName && parsed.yes) return parsed;

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    if (!parsed.projectName) {
      const answer = (await rl.question("Project name: ")).trim();
      parsed.projectName = answer;
    }

    if (!SUPPORTED_TEMPLATES.has(parsed.template)) {
      const answer = (
        await rl.question("Template (frontend/fullstack): ")
      ).trim();
      if (SUPPORTED_TEMPLATES.has(answer)) {
        parsed.template = answer;
      }
    }
  } finally {
    rl.close();
  }

  return parsed;
}

async function main() {
  const parsed = parseArgs(process.argv.slice(2));
  await promptMissingValues(parsed);

  if (!parsed.projectName) {
    throw new Error("Project name is required.");
  }
  if (!isValidProjectName(parsed.projectName)) {
    throw new Error(
      `Invalid project name "${parsed.projectName}". Use letters, numbers, - or _.`
    );
  }
  if (!SUPPORTED_TEMPLATES.has(parsed.template)) {
    throw new Error(
      `Template must be one of: ${[...SUPPORTED_TEMPLATES].join(", ")}.`
    );
  }

  const targetDir = path.resolve(process.cwd(), parsed.projectName);
  const templateDir = path.join(templatesRoot, parsed.template);

  if (!fs.existsSync(templateDir)) {
    throw new Error(`Template folder not found: ${templateDir}`);
  }

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  ensureEmptyDirectory(targetDir);

  copyDirectory(templateDir, targetDir);
  replaceProjectNameTokens(targetDir, parsed.projectName);

  console.log(`\nCreated ${parsed.template} project in ${targetDir}`);

  if (parsed.install) {
    console.log("\nInstalling dependencies with pnpm...");
    await runPnpmInstall(targetDir);
  }

  console.log(`
Next steps:
  cd ${parsed.projectName}
  pnpm install
  pnpm dev

Quality checks:
  pnpm quality
  pnpm deps:check
  pnpm seo:analyze
`);
}

main().catch((error) => {
  console.error(`\nError: ${error.message}`);
  process.exit(1);
});
