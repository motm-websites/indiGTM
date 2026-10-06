import "server-only";

// Server-only: forwards contact-form leads to the CRM. Never import from client code.

// The five fields the CRM ingest API accepts.
export type CrmLead = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
};

const DEFAULT_CRM_ENDPOINT = "https://leadmanagement.b2botix.ai/api/v1/public/leads";
const CRM_TIMEOUT_MS = 5000;
const MAX_RETRY_AFTER_SECONDS = 5;
const RETRY_DELAY_MS = 1000;

type AttemptResult = { done: true } | { done: false; reason: string; retryDelayMs: number };

/** Parses Retry-After (delta-seconds or HTTP-date) into seconds, or null. */
function parseRetryAfterSeconds(header: string | null): number | null {
  if (!header) return null;
  const value = header.trim();
  if (/^\d+$/.test(value)) return Number(value);
  const date = Date.parse(value);
  if (Number.isNaN(date)) return null;
  return Math.max(0, Math.ceil((date - Date.now()) / 1000));
}

async function readBodySnippet(res: Response): Promise<string> {
  try {
    return (await res.text()).slice(0, 300);
  } catch {
    return "";
  }
}

async function attempt(endpoint: string, ingestKey: string, lead: CrmLead, attemptNo: number): Promise<AttemptResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CRM_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Ingest-Key": ingestKey },
      body: JSON.stringify(lead),
      signal: controller.signal,
      cache: "no-store",
    });
    const status = res.status;

    if (status === 201) {
      console.info(`[crm] lead created (status 201, attempt ${attemptNo})`);
      return { done: true };
    }
    if (status === 200) {
      console.info(`[crm] lead accepted as duplicate (status 200, attempt ${attemptNo})`);
      return { done: true };
    }
    if (status === 401) {
      console.error("[crm] authentication failed (401) — check CRM_INGEST_KEY; not retrying");
      return { done: true };
    }
    if (status === 413) {
      console.error("[crm] payload too large (413); not retrying");
      return { done: true };
    }
    if (status === 422) {
      console.error(`[crm] unusable submission (422); not retrying. Response: ${await readBodySnippet(res)}`);
      return { done: true };
    }
    if (status === 429) {
      const retryAfter = parseRetryAfterSeconds(res.headers.get("retry-after"));
      if (retryAfter !== null && retryAfter <= MAX_RETRY_AFTER_SECONDS) {
        return { done: false, reason: `rate limited (429, Retry-After ${retryAfter}s)`, retryDelayMs: retryAfter * 1000 };
      }
      console.error(
        `[crm] rate limited (429) with Retry-After "${res.headers.get("retry-after") ?? ""}" missing or above ${MAX_RETRY_AFTER_SECONDS}s; not retrying`
      );
      return { done: true };
    }
    if (status >= 500) {
      return { done: false, reason: `server error (${status})`, retryDelayMs: RETRY_DELAY_MS };
    }

    // Anything else (other 2xx, 3xx, 400, 403, 404, ...) is outside the CRM contract.
    console.error(`[crm] unexpected status ${status}; not retrying. Response: ${await readBodySnippet(res)}`);
    return { done: true };
  } catch (err) {
    const reason = controller.signal.aborted
      ? `timed out after ${CRM_TIMEOUT_MS}ms`
      : `network error: ${err instanceof Error ? err.message : "unknown"}`;
    return { done: false, reason, retryDelayMs: RETRY_DELAY_MS };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Sends a lead to the CRM. Never throws and never affects the contact form's
 * response; failures are logged server-side only. Retries at most once.
 */
export async function forwardLeadToCrm(lead: CrmLead): Promise<void> {
  try {
    if (process.env.CRM_ENABLED?.trim() !== "true") return;

    const endpoint = process.env.CRM_ENDPOINT?.trim() || DEFAULT_CRM_ENDPOINT;
    const ingestKey = process.env.CRM_INGEST_KEY?.trim();
    if (!ingestKey) {
      console.error("[crm] CRM_ENABLED is true but CRM_INGEST_KEY is not set; skipping CRM");
      return;
    }

    const first = await attempt(endpoint, ingestKey, lead, 1);
    if (first.done) return;

    console.warn(`[crm] request failed (${first.reason}); retrying once`);
    await new Promise((resolve) => setTimeout(resolve, first.retryDelayMs));

    const second = await attempt(endpoint, ingestKey, lead, 2);
    if (!second.done) {
      console.error(`[crm] request failed after retry (${second.reason}); lead not delivered to CRM`);
    }
  } catch (err) {
    console.error(`[crm] unexpected error: ${err instanceof Error ? err.message : "unknown"}`);
  }
}
