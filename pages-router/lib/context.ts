import ContextDev from "context.dev";

// One client for the whole app. It reads CONTEXT_DEV_API_KEY from the environment.
// Only API routes in pages/api import this file, and those never ship to the browser,
// so the key stays on the server. (The "server-only" package is for the App Router,
// and it throws when the Pages Router imports it.)
export const contextDev = new ContextDev();
