import { execSync } from "node:child_process";
import { rmSync } from "node:fs";

console.log("Stopping Node processes...");
try {
  if (process.platform === "win32") {
    execSync(
      "powershell -NoProfile -Command \"Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force\"",
      { stdio: "inherit" }
    );
  } else {
    execSync("pkill -f 'next dev' || true", { stdio: "inherit" });
  }
} catch {
  // no running node processes
}

for (const dir of [".next", "node_modules/.cache"]) {
  console.log(`Removing ${dir}...`);
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    // already clean
  }
}

console.log("Starting dev server on http://localhost:3000 ...\n");
execSync("npm run dev", { stdio: "inherit" });
