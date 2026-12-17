import { spawn, spawnSync } from "node:child_process";
import net from "node:net";
import path from "node:path";
import process from "node:process";

const ROOT_DIR = process.cwd();
const BACKEND_DIR = path.join(ROOT_DIR, "backend");
const FRONTEND_DIR = path.join(ROOT_DIR, "frontend");
const IS_WIN = process.platform === "win32";

const VENV_PYTHON = IS_WIN
  ? path.join(BACKEND_DIR, "venv", "Scripts", "python.exe")
  : path.join(BACKEND_DIR, "venv", "bin", "python");

const VENV_ALEMBIC = IS_WIN
  ? path.join(BACKEND_DIR, "venv", "Scripts", "alembic.exe")
  : path.join(BACKEND_DIR, "venv", "bin", "alembic");

function prefixStream(stream, label, writer) {
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (line.length > 0) {
        writer.write(`[${label}] ${line}\n`);
      }
    }
  });
  stream.on("end", () => {
    if (buffer.length > 0) {
      writer.write(`[${label}] ${buffer}\n`);
    }
  });
}

function checkPortOpen(host, port, timeoutMs = 2000) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("timeout", () => {
      socket.destroy();
      resolve(false);
    });
    socket.once("error", () => {
      socket.destroy();
      resolve(false);
    });
    socket.connect(port, host);
  });
}

async function main() {
  console.log("[db] Checking PostgreSQL on localhost:5432...");
  const pgUp = await checkPortOpen("127.0.0.1", 5432);
  if (!pgUp) {
    console.error(
      "[db] PostgreSQL is not reachable on localhost:5432. Start your PostgreSQL service and retry.",
    );
    process.exit(1);
  }
  console.log("[db] PostgreSQL is reachable.");

  console.log("[db] Ensuring Alembic migrations are up to date...");
  const migrateResult = spawnSync(VENV_ALEMBIC, ["upgrade", "head"], {
    cwd: BACKEND_DIR,
    stdio: "inherit",
  });
  if (migrateResult.status !== 0) {
    console.error("[db] Alembic migration check failed.");
    process.exit(migrateResult.status ?? 1);
  }

  console.log("[backend] Starting FastAPI on http://localhost:8000 ...");
  const backendProc = spawn(
    VENV_PYTHON,
    ["-m", "uvicorn", "app.main:app", "--reload", "--host", "127.0.0.1", "--port", "8000"],
    { cwd: BACKEND_DIR, stdio: ["ignore", "pipe", "pipe"] },
  );
  prefixStream(backendProc.stdout, "backend", process.stdout);
  prefixStream(backendProc.stderr, "backend", process.stderr);

  console.log("[frontend] Starting Vite on http://localhost:5173 ...");
  const npmCmd = IS_WIN ? "npm.cmd" : "npm";
  const frontendProc = spawn(
    npmCmd,
    ["run", "dev", "--", "--port", "5173"],
    { cwd: FRONTEND_DIR, shell: IS_WIN, stdio: ["ignore", "pipe", "pipe"] },
  );
  prefixStream(frontendProc.stdout, "frontend", process.stdout);
  prefixStream(frontendProc.stderr, "frontend", process.stderr);

  let shuttingDown = false;
  function shutdown(signal) {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`\n[all] Shutting down (${signal})...`);
    if (IS_WIN) {
      if (backendProc.pid) {
        spawnSync("taskkill", ["/pid", String(backendProc.pid), "/t", "/f"], { stdio: "ignore" });
      }
      if (frontendProc.pid) {
        spawnSync("taskkill", ["/pid", String(frontendProc.pid), "/t", "/f"], { stdio: "ignore" });
      }
    } else {
      backendProc.kill("SIGTERM");
      frontendProc.kill("SIGTERM");
    }
    process.exit(0);
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));

  backendProc.on("exit", (code) => {
    if (!shuttingDown) {
      console.error(`[backend] Exited with code ${code ?? 1}`);
      shutdown("backend-exit");
    }
  });
  frontendProc.on("exit", (code) => {
    if (!shuttingDown) {
      console.error(`[frontend] Exited with code ${code ?? 1}`);
      shutdown("frontend-exit");
    }
  });
}

main().catch((err) => {
  console.error("[all] Startup error:", err);
  process.exit(1);
});
