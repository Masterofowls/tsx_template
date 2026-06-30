#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { spawnSync } from "node:child_process";

function printUsage() {
  console.log(
    "Usage: node ./scripts/bootstrap-from-git.mjs <repo-url> <project-name> [frontend|fullstack] [--install] [--branch <name>]"
  );
}

function parseArgs(argv) {
  if (argv.length < 2) {
    printUsage();
    process.exit(1);
  }

  const repoUrl = argv[0];
  const projectName = argv[1];
  let template = "frontend";
  let install = false;
  let branch = "main";

  const remaining = argv.slice(2);
  for (let i = 0; i < remaining.length; i += 1) {
    const value = remaining[i];
    if (!value) continue;

    if (value === "--install") {
      install = true;
      continue;
    }

    if (value === "--branch") {
      const next = remaining[i + 1];
      if (!next) {
        throw new Error("--branch requires a value.");
      }
      branch = next;
      i += 1;
      continue;
    }

    if (value === "frontend" || value === "fullstack") {
      template = value;
      continue;
    }

    throw new Error(`Unknown argument: ${value}`);
  }

  return {
    repoUrl,
    projectName,
    template,
    install,
    branch,
  };
}

function runCommand(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    shell: true,
  });

  if (typeof result.status === "number" && result.status !== 0) {
    throw new Error(`${command} exited with code ${result.status}.`);
  }
}

function ensureGitAvailable() {
  const result = spawnSync("git", ["--version"], { shell: true });
  if (result.status !== 0) {
    throw new Error("git is required but not available in PATH.");
  }
}

function main() {
  const { repoUrl, projectName, template, install, branch } = parseArgs(process.argv.slice(2));
  const tempDir = path.join(os.tmpdir(), `adaptive-template-${randomUUID()}`);

  ensureGitAvailable();

  try {
    console.log(`[bootstrap] Cloning ${repoUrl} (${branch}) into temp directory...`);
    runCommand("git", ["clone", "--depth", "1", "--branch", branch, repoUrl, tempDir], process.cwd());

    const createScript = path.join(tempDir, "bin", "create-adaptive-react-template.mjs");
    if (!fs.existsSync(createScript)) {
      throw new Error("Generator script not found in cloned repository.");
    }

    const createArgs = [createScript, projectName, "--template", template, "--yes"];
    if (install) {
      createArgs.push("--install");
    }

    console.log(`[bootstrap] Generating project '${projectName}' with '${template}' template...`);
    runCommand("node", createArgs, process.cwd());
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : "Unknown bootstrap error.";
  console.error(`[bootstrap] Error: ${message}`);
  process.exit(1);
}
