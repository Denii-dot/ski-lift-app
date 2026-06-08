import { backendUrl, healthUrl } from "./backend-url.mjs";

const timeoutMs = 120_000;
const intervalMs = 2000;

async function waitForBackend() {
  console.log(`Waiting for backend at ${healthUrl} ...`);
  const start = Date.now();

  while (Date.now() - start < timeoutMs) {
    try {
      const response = await fetch(healthUrl);
      if (response.ok) {
        console.log(`Backend ready at ${backendUrl}`);
        return;
      }
    } catch {
      // backend still starting
    }

    process.stdout.write(".");
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  console.error(
    `\nBackend did not respond within ${timeoutMs / 1000}s.\n` +
      "Check Docker Desktop and run: docker compose logs backend"
  );
  process.exit(1);
}

waitForBackend();
