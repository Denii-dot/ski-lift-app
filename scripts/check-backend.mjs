import { healthUrl } from "./backend-url.mjs";

async function checkBackend() {
  try {
    const response = await fetch(healthUrl, { signal: AbortSignal.timeout(3000) });
    if (response.ok) {
      return;
    }
  } catch {
    // handled below
  }

  console.error(
    `Backend is not available at ${healthUrl}.\n` +
      "Start it first with: npm run docker:up\n" +
      "(Make sure Docker Desktop is running.)"
  );
  process.exit(1);
}

checkBackend();
