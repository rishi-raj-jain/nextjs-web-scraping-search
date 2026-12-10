import "server-only";
import ContextDev from "context.dev";

// One client for the whole app. It reads CONTEXT_DEV_API_KEY from the environment,
// and the import of "server-only" keeps this file (and the key) out of client bundles.
export const contextDev = new ContextDev();
